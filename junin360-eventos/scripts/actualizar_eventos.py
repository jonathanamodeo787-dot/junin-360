#!/usr/bin/env python3
"""Genera eventos.json para Junín360.

Fuentes:
  - data/eventos.manual.json  -> eventos cargados y verificados a mano (fuente de verdad).
  - Qué Gran Plan (automática) -> https://quegranplan.com/junin/eventos/...
  - data/excluidos.json       -> ids automáticos que NO deben publicarse (datos en conflicto o dudosos).
Reglas: solo se publica un evento con título, fecha válida, lugar y enlace a la fuente;
se fusionan duplicados; se descartan los ya pasados; si una fuente falla se conservan
sus eventos anteriores (no se borra nada por un error de red).
Uso: python scripts/actualizar_eventos.py [--sin-red] [--hoy AAAA-MM-DD] [--ahora ISO]
Solo usa la biblioteca estándar.
"""
import argparse, difflib, html, json, re, sys, time, unicodedata, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

try:
    from zoneinfo import ZoneInfo
    TZ = ZoneInfo("America/Argentina/Buenos_Aires")
except Exception:  # sin base tzdata
    TZ = timezone(timedelta(hours=-3))

RAIZ = Path(__file__).resolve().parent.parent
MANUAL, SALIDA = RAIZ / "data" / "eventos.manual.json", RAIZ / "eventos.json"
EXCLUIDOS = RAIZ / "data" / "excluidos.json"
CATS = {"Música", "Deportes", "Ferias", "Teatro", "Cultura", "Otros"}
# Categorías de Qué Gran Plan -> categorías de Junín360. Lo que no figura acá (festival, gastronomía,
# aire libre, evento, "mas-eventos"...) se publica como "Otros".
QGP_CAT = {"musica": "Música", "teatro": "Teatro", "deportes": "Deportes", "feria": "Ferias", "danza": "Cultura"}
# Listados que se recorren (se omite "cine" y la portada, que mezcla las 3 ciudades y la cartelera de cine).
QGP_LISTADOS = ["https://quegranplan.com/junin/categoria/%s/" % c for c in ("musica", "teatro", "mas-eventos")]
QGP_EXCLUIR = {"cine"}  # cartelera de cine: no se publica como evento
UA = "Junin360-bot/1.0 (+https://github.com/jonathanamodeo787-dot/junin-360)"
STOP = {"de", "la", "el", "en", "los", "las", "y", "del", "a", "un", "una"}
RE_FECHA, RE_HORA = re.compile(r"^\d{4}-\d{2}-\d{2}$"), re.compile(r"^([01]\d|2[0-3]):[0-5]\d$")


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "es-AR"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read().decode("utf-8", "replace")


def norm(s):
    s = unicodedata.normalize("NFKD", (s or "").lower())
    s = re.sub(r"[^a-z0-9 ]", " ", "".join(c for c in s if not unicodedata.combining(c)))
    return " ".join(w for w in s.split() if w not in STOP)


# ---------- Fuente automática: Qué Gran Plan ----------
def meta(t, prop):
    m = re.search(r'<meta[^>]+(?:property|name)="%s"[^>]+content="([^"]*)"' % re.escape(prop), t)
    return html.unescape(m.group(1)).strip() if m else None


def slugs_listado(url_base, maxpag=3):
    """Slugs /junin/eventos/<id>-<slug>/ de un listado (recorre la paginación hasta que no aparezcan nuevos)."""
    vistos = []
    for n in range(1, maxpag + 1):
        url = url_base if n == 1 else f"{url_base}?page={n}"
        try:
            nuevos = [s for s in re.findall(r"/junin/eventos/(\d+-[a-z0-9-]+)/", get(url)) if s not in vistos]
        except Exception as e:
            print(f"[qgp] listado {url}: {e}", file=sys.stderr)
            break
        finally:
            time.sleep(1)
        if not nuevos:
            break
        vistos += list(dict.fromkeys(nuevos))
    return vistos


def descripcion_util(d):
    """og:description de QGP a veces solo repite 'Día: ... Hora: ... Lugar: ...' (ya mostrado en la ficha): se descarta."""
    if not d:
        return None
    if re.search(r"\b(Día|Hora|Lugar)\s*:", d) and len(d) < 220:
        return None
    return d


def evento_qgp(slug, t):
    """Extrae un evento de la HTML de su ficha. Devuelve None si falta algún dato obligatorio o es cine."""
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", t, re.S)
    if not h1:
        return None
    titulo = html.unescape(re.sub(r"<[^>]+>", "", h1.group(1))).strip()
    # enlace "Agregar a mi calendario": dates=AAAAMMDD[THHMMSS]/AAAAMMDD[THHMMSS]
    cal = re.search(r"dates=(\d{8})(?:T(\d{4})\d{2})?(?:%2F|/)(\d{8})?", t)
    lug = re.search(r'href="[^"]*/junin/lugares/[^"]*"[^>]*>([^<]+)</a>', t)
    cats = re.findall(r"/junin/categoria/([a-z-]+)/", t[max(0, h1.start() - 6000):h1.start()])
    cat = cats[-1] if cats else None  # la última categoría antes del título es la del evento
    if cat in QGP_EXCLUIR or not (titulo and cal and lug):
        return None
    d, hhmm, fin = cal.group(1), cal.group(2), cal.group(3)
    fecha = f"{d[:4]}-{d[4:6]}-{d[6:]}"
    ev = {
        "id": "qgp-" + slug.split("-")[0], "titulo": titulo,
        "categoria": QGP_CAT.get(cat, "Otros"),
        "fecha": fecha, "hora": f"{hhmm[:2]}:{hhmm[2:]}" if hhmm else None,
        "lugar": html.unescape(lug.group(1)).strip(),
        "descripcion": descripcion_util(meta(t, "og:description")),
        "imagen_original": None, "mapa": None,
        # "Gratis" solo se busca entre el título y el enlace de calendario: más abajo están los "Otros eventos".
        "gratis": bool(re.search(r">\s*Gratis\s*<", t[h1.start():cal.start()], re.I)),
        "fuente": {"nombre": "Qué Gran Plan", "url": f"https://quegranplan.com/junin/eventos/{slug}/"},
        "verificado_en": datetime.now(TZ).date().isoformat(),
    }
    if re.search(r"\bferia\b", titulo, re.I):
        ev["categoria"] = "Ferias"
    img = meta(t, "og:image")
    if img and "default-og-image" not in img:
        ev["imagen_original"] = img
    mapa = re.search(r'href="(https://www\.google\.com/maps[^"]+)"', t)
    if mapa:
        ev["mapa"] = html.unescape(mapa.group(1))
    # Evento de varios días (sin hora): el fin del calendario es exclusivo, se resta un día.
    if fin and not hhmm:
        ultimo = (datetime.strptime(fin, "%Y%m%d") - timedelta(days=1)).date().isoformat()
        if ultimo > fecha:
            ev["fecha_fin"] = ultimo
    return ev


def scraper_qgp():
    slugs = []
    for url in QGP_LISTADOS:
        for s in slugs_listado(url):
            if s not in slugs:
                slugs.append(s)
    if not slugs:
        raise RuntimeError("Qué Gran Plan: no se encontraron eventos de Junín (¿cambió el HTML o hay un bloqueo?)")
    out = []
    for s in slugs[:150]:
        url = f"https://quegranplan.com/junin/eventos/{s}/"
        try:
            ev = evento_qgp(s, get(url))
            if ev:
                out.append(ev)
        except Exception as e:
            print(f"[qgp] {url}: {e}", file=sys.stderr)
        time.sleep(1)
    return out


# ---------- Validación, duplicados, poda ----------
def problemas(e):
    p = []
    if not (e.get("titulo") or "").strip(): p.append("falta título")
    if not RE_FECHA.match(e.get("fecha") or ""): p.append("fecha inválida")
    else:
        try: datetime.strptime(e["fecha"], "%Y-%m-%d")
        except ValueError: p.append("fecha inexistente")
    if e.get("fecha_fin") and (not RE_FECHA.match(e["fecha_fin"]) or e["fecha_fin"] < e.get("fecha", "")): p.append("fecha_fin inválida")
    if e.get("hora") and not RE_HORA.match(e["hora"]): p.append("hora inválida (HH:MM)")
    if not (e.get("lugar") or "").strip(): p.append("falta lugar")
    if e.get("categoria") not in CATS: p.append(f"categoría fuera de {sorted(CATS)}")
    f = e.get("fuente") or {}
    if not (f.get("nombre") and str(f.get("url", "")).startswith("https://")): p.append("falta fuente con URL https")
    return p


def mismo(a, b):
    if a["fecha"] != b["fecha"]: return False
    ta = {norm(x) for x in [a["titulo"]] + a.get("alias", [])}
    tb = {norm(x) for x in [b["titulo"]] + b.get("alias", [])}
    return any(x and y and (x == y or difflib.SequenceMatcher(None, x, y).ratio() >= .85
               or (min(len(x), len(y)) >= 8 and (x in y or y in x))) for x in ta for y in tb)


def fusionar(a, b):
    for k in ("hora", "hora_texto", "direccion", "mapa", "imagen_original", "descripcion"):
        if b.get(k) and (not a.get(k) or (k == "descripcion" and len(b[k]) > len(a[k]))): a[k] = b[k]
    for k in ("hora", "lugar"):
        x, y = a.get(k), b.get(k)
        if x and y and norm(x) != norm(y) and norm(x) not in norm(y) and norm(y) not in norm(x):
            a.setdefault("conflictos", []).append({"campo": k, "valores": [x, y]})
    ya = {a["fuente"]["url"]} | {f["url"] for f in a.get("otras_fuentes", [])}
    for f in [b["fuente"]] + b.get("otras_fuentes", []):
        if f["url"] not in ya: a.setdefault("otras_fuentes", []).append(f); ya.add(f["url"])
    a["gratis"] = bool(a.get("gratis") or b.get("gratis"))
    a["destacado"] = bool(a.get("destacado") or b.get("destacado"))
    a["verificado_en"] = max(a.get("verificado_en", ""), b.get("verificado_en", ""))
    return a


def cargar_excluidos():
    if not EXCLUIDOS.exists():
        return {}
    return {x["id"]: x.get("motivo", "") for x in json.loads(EXCLUIDOS.read_text(encoding="utf-8")) if x.get("id")}


def procesar(manual, auto, previos, hoy, qgp_ok, excluidos=None):
    candidatos, descartados = [], []
    excluidos = excluidos or {}
    lista = list(manual) + list(auto) + ([] if qgp_ok else [p for p in previos if str(p.get("id", "")).startswith("qgp-")])
    for e in lista:
        if e.get("id") in excluidos:
            descartados.append((e.get("titulo"), [f"excluido a mano: {excluidos[e['id']]}"]))
            continue
        pr = problemas(e)
        (descartados.append((e.get("titulo"), pr)) if pr else candidatos.append(e))
    unicos = []
    for e in candidatos:
        e = json.loads(json.dumps(e))
        dup = next((u for u in unicos if mismo(u, e)), None)
        fusionar(dup, e) if dup else unicos.append(e)
    vigentes = [e for e in unicos if (e.get("fecha_fin") or e["fecha"]) >= hoy]
    vigentes.sort(key=lambda e: (e["fecha"], e.get("hora") or "99:99", norm(e["titulo"])))
    return vigentes, descartados, len(unicos) - len(vigentes)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--sin-red", action="store_true"); ap.add_argument("--hoy"); ap.add_argument("--ahora")
    a = ap.parse_args()
    ahora = datetime.fromisoformat(a.ahora) if a.ahora else datetime.now(TZ)
    hoy = a.hoy or ahora.astimezone(TZ).date().isoformat()

    manual = json.loads(MANUAL.read_text(encoding="utf-8"))
    malos = [(e.get("titulo"), problemas(e)) for e in manual if problemas(e)]
    if malos:  # error del editor: fallar para que se vea y no publicar nada incompleto
        for t, p in malos: print(f"ERROR en eventos.manual.json · {t}: {', '.join(p)}", file=sys.stderr)
        sys.exit(2)
    previo = json.loads(SALIDA.read_text(encoding="utf-8")) if SALIDA.exists() else {}
    estado, auto, qgp_ok = [], [], False
    if not a.sin_red:
        try:
            auto, qgp_ok = scraper_qgp(), True
            estado.append({"nombre": "Qué Gran Plan", "ok": True, "eventos": len(auto)})
        except Exception as e:
            print(f"[qgp] FALLÓ: {e}", file=sys.stderr)
            estado.append({"nombre": "Qué Gran Plan", "ok": False, "eventos": 0})
    estado.append({"nombre": "Carga manual", "ok": True, "eventos": len(manual)})

    eventos, descartados, pasados = procesar(manual, auto, previo.get("eventos", []), hoy, qgp_ok, cargar_excluidos())
    for t, p in descartados: print(f"[descartado] {t}: {', '.join(p)}")
    nuevo = {"eventos": eventos, "fuentes": estado}
    viejo = {"eventos": previo.get("eventos"), "fuentes": previo.get("fuentes")}
    if nuevo == viejo and SALIDA.exists():
        print(f"Sin cambios ({len(eventos)} eventos vigentes, {pasados} pasados descartados)."); return
    nuevo = {"actualizado": ahora.astimezone(TZ).isoformat(timespec="minutes"), **nuevo}
    SALIDA.write_text(json.dumps(nuevo, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"eventos.json actualizado: {len(eventos)} vigentes, {pasados} pasados descartados, {len(descartados)} inválidos.")


if __name__ == "__main__":
    main()
