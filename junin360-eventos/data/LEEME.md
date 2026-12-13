# Carga manual de eventos (Junín360)

`data/eventos.manual.json` es la fuente de verdad: lo que cargues acá se publica
y se fusiona con lo automático (Qué Gran Plan). Cada 6 horas el workflow regenera `eventos.json`.

## Campos de cada evento
Obligatorios: `id` (único, ej. `manual-nombre`), `titulo`, `categoria`
(`Música`, `Deportes`, `Ferias`, `Teatro`, `Cultura` u `Otros`), `fecha` (AAAA-MM-DD),
`lugar`, `fuente` → `{ "nombre": "...", "url": "https://..." }`.

Opcionales: `hora` (HH:MM) o `hora_texto`, `fecha_fin`, `direccion`, `descripcion`,
`imagen_original` (https), `mapa`, `gratis` (true solo si la fuente lo dice), `destacado`,
`alias` (otros nombres, para detectar duplicados), `otras_fuentes`, `verificado_en`.

Si falta un obligatorio, el script falla (no publica nada incompleto).
Los eventos pasados se eliminan solos.

## Ocultar un evento automático dudoso
Agregá su id a `data/excluidos.json` con el motivo.

## Probar en tu PC
    python scripts/actualizar_eventos.py --sin-red   # sin internet, usa solo lo manual y lo previo
    python -m http.server                             # abrir http://localhost:8000/eventos.html
(`eventos.html` no carga si se abre con doble clic: necesita un servidor.)
