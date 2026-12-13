/* Junín360 · Comercios — DATOS FICTICIOS DE DEMOSTRACIÓN. No hay backend: todo es visual. */
const U=(id,w=900)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const CATS=[["Todos","✦"],["Gastronomía","🍽️"],["Cultura y libros","📚"],["Deporte y bienestar","🏋️"],["Flores y regalos","💐"],["Belleza","💈"],["Moda","👕"],["Hogar","🏠"],["Servicios","🛠️"]];
const COMERCIOS=[
{id:"nomade",n:"Café Nómade",cat:"Gastronomía",ico:"☕",c:["#c8793a","#6b3412"],v:1,dest:1,nuevo:0,
 tag:"Café de especialidad y pastelería casera",
 desc:"Granos de tostadores argentinos, pastelería hecha cada mañana y un rincón con enchufes y wifi para trabajar o charlar sin apuro. Hay opciones veganas y sin TACC.",
 dir:"Av. San Martín 450",zona:"Centro",tel:"+54 236 555-0101",wa:"+54 9 236 555-0101",ig:"@cafenomade.demo",fb:"Café Nómade",web:"cafenomade.demo",
 hor:[["Lunes a viernes","8:00 – 20:30"],["Sábados","9:00 – 21:30"],["Domingos","Cerrado"]],
 pagos:["Efectivo","Débito","Crédito","Mercado Pago","Transferencia"],
 cover:"1554118811-1e0d58224f24",gal:["1495474472287-4d71bcdd2085","1509042239860-f550ce710b93","1447933601403-0c6688de566e","1511920170033-f8396924c348"],
 prod:[["Flat white","Doble shot con leche texturizada","$3.200","☕"],["Cold brew","Infusión en frío por 18 hs","$3.600","🧊"],["Medialunas x3","De manteca, horneadas al día","$2.900","🥐"],["Tostado de jamón crudo","Pan de campo, rúcula y queso","$7.800","🥪"],["Torta del día","Porción individual","$4.500","🍰"],["Desayuno nómade","Café + tostado + jugo","$9.900","🍳"]],
 posts:[{t:"promo",w:"Hace 2 h",txt:"Todos los martes, 2×1 en cafés de filtro. ¡Traé a quien quieras!",big:"2×1",sm:"Martes · 16 a 19 hs",l:48,k:9},
  {t:"foto",w:"Ayer",txt:"Nueva carta de verano: cold brew, limonada de menta y tostados de jamón crudo. 🌿",img:1,l:131,k:22},
  {t:"horario",w:"Hace 3 días",txt:"Cambio de horario por las fiestas",det:["Sáb 24/12: 9 a 14 hs","Dom 25/12: cerrado","Sáb 31/12: 9 a 15 hs"],l:64,k:3}]},
{id:"espiga",n:"Panadería La Espiga Dorada",cat:"Gastronomía",ico:"🥖",c:["#d9a441","#8a5a12"],v:1,dest:1,nuevo:0,
 tag:"Panadería artesanal desde 1998",
 desc:"Pan de masa madre, facturas, sándwiches de miga y tortas por encargo. Trabajamos con harinas de la zona y horneamos tres veces al día.",
 dir:"Belgrano 812",zona:"Barrio Norte",tel:"+54 236 555-0102",wa:"+54 9 236 555-0102",ig:"@laespigadorada.demo",fb:"La Espiga Dorada",web:"",
 hor:[["Lunes a sábados","7:00 – 13:00 y 16:30 – 21:00"],["Domingos","7:30 – 13:00"]],
 pagos:["Efectivo","Débito","Mercado Pago","Transferencia"],
 cover:"1509440159596-0249088772ff",gal:["1555507036-ab1f4038808a","1608198093002-ad4e005484ec","1517433670267-08bbd4be890f","1586444248902-2f64eddc13df"],
 prod:[["Pan de masa madre","Fermentación de 48 hs","$4.800","🍞"],["Facturas x12","Surtidas, de grasa o manteca","$6.900","🥐"],["Sándwiches de miga","Docena, variedad a elección","$12.500","🥪"],["Torta de cumpleaños","Por encargo, 10 porciones","$28.000","🎂"],["Budín de limón","Entero","$5.400","🍋"],["Pan sin TACC","Producción limitada","$6.200","🌾"]],
 posts:[{t:"producto",w:"Hace 1 h",txt:"Llegó el pan de masa madre de 48 hs. Salen 30 unidades por día, ¡reservá el tuyo!",img:0,pn:"Pan de masa madre",pp:"$4.800",l:87,k:14},
  {t:"evento",w:"Ayer",txt:"Aprendé a hacer tu propio pan en casa. Cupos limitados, se entrega delantal y receta.",en:"Taller de pan casero",d:"20",m:"DIC",lg:"La Espiga Dorada · 18 hs",l:55,k:19},
  {t:"texto",w:"Hace 4 días",txt:"Gracias a todos por hacer de este finde el de más pedidos de pan dulce del año. Quedan los últimos para el 24 y el 31: pedilos hasta el jueves. 🎄",l:203,k:31}]},
{id:"paginas",n:"Librería Páginas del Oeste",cat:"Cultura y libros",ico:"📖",c:["#3b5bdb","#1a2a6b"],v:1,dest:1,nuevo:0,
 tag:"Libros, papelería y juegos de mesa",
 desc:"Una librería independiente con novedades, autores argentinos, literatura infantil y un rincón de lectura. Hacemos pedidos especiales y envolvemos para regalo sin cargo.",
 dir:"Rivadavia 275",zona:"Centro",tel:"+54 236 555-0103",wa:"+54 9 236 555-0103",ig:"@paginasdeloeste.demo",fb:"Páginas del Oeste",web:"paginasdeloeste.demo",
 hor:[["Lunes a viernes","9:00 – 13:00 y 16:00 – 20:30"],["Sábados","9:30 – 13:30 y 17:00 – 20:00"],["Domingos","Cerrado"]],
 pagos:["Efectivo","Débito","Crédito","Mercado Pago"],
 cover:"1507842217343-583bb7270b66",gal:["1481627834876-b7833e8f5570","1524995997946-a1c2e315a42f","1495446815901-a7297e633e8d","1512820790803-83ca734da794"],
 prod:[["Novedades del mes","Narrativa y ensayo","Desde $18.000","📘"],["Libros infantiles","Cuentos ilustrados","Desde $9.500","🧸"],["Juegos de mesa","Para toda la familia","Desde $22.000","🎲"],["Agendas 2027","Varios formatos","Desde $12.000","📓"],["Útiles escolares","Reservá la lista","Consultar","✏️"],["Envoltorio de regalo","Sin cargo","Gratis","🎁"]],
 posts:[{t:"aniversario",w:"Hace 5 h",txt:"¡Cumplimos 10 años! Gracias por leernos, elegirnos y recomendarnos. Esta semana, 15% off en todo el local y sorteo de una biblioteca de regalo.",yrs:"10",l:312,k:58},
  {t:"video",w:"Ayer",txt:"Un recorrido rápido por las novedades de diciembre. ¿Cuál se viene con vos?",img:0,dur:"0:42",l:96,k:12},
  {t:"producto",w:"Hace 6 días",txt:"Pack Clásicos de bolsillo: 5 títulos para tener siempre a mano.",img:2,pn:"Pack Clásicos de bolsillo",pp:"$39.900",l:41,k:5}]},
{id:"pulso",n:"Pulso Gym",cat:"Deporte y bienestar",ico:"💪",c:["#e03131","#7a0f0f"],v:1,dest:0,nuevo:1,
 tag:"Musculación, funcional y clases grupales",
 desc:"Un gimnasio recién inaugurado con sala de musculación, funcional, spinning y entrenadores en todos los turnos. Primera clase de prueba gratis.",
 dir:"Sarmiento 1130",zona:"Zona Sur",tel:"+54 236 555-0104",wa:"+54 9 236 555-0104",ig:"@pulsogym.demo",fb:"Pulso Gym Junín",web:"",
 hor:[["Lunes a viernes","6:30 – 22:30"],["Sábados","9:00 – 14:00"],["Domingos y feriados","Cerrado"]],
 pagos:["Efectivo","Débito","Crédito","Transferencia","Mercado Pago"],
 cover:"1534438327276-14e5300c3a48",gal:["1571019613454-1cb2f99b2d8b","1517836357463-d25dfeac3438","1540497077202-7c8a3999166f","1558611848-73f7eb4001a1"],
 prod:[["Pase libre mensual","Todas las salas y clases","$28.000","🏋️"],["Pase 3 veces por semana","Elegís los días","$22.000","📅"],["Clase de spinning","Clase suelta","$4.500","🚴"],["Entrenamiento personal","Plan a medida, 1 mes","$45.000","🎯"],["Funcional","Grupos reducidos","Incluido","🤸"],["Clase de prueba","Primera vez","Gratis","🎟️"]],
 posts:[{t:"promo",w:"Hace 30 min",txt:"Sumate en diciembre y no pagues la matrícula. Válido hasta agotar cupos de inauguración.",big:"0 matrícula",sm:"Hasta el 31/12",l:77,k:16},
  {t:"video",w:"Ayer",txt:"Así se vive una clase de funcional a las 19 hs. 🔥 Vení a probar gratis.",img:1,dur:"1:05",l:152,k:27},
  {t:"horario",w:"Hace 2 días",txt:"Ampliamos el horario de la mañana",det:["Lunes a viernes desde las 6:30 hs","Nuevo turno de funcional 7:00 hs"],l:39,k:4}]},
{id:"petalo",n:"Florería Pétalo",cat:"Flores y regalos",ico:"🌸",c:["#d6336c","#7a1a3a"],v:0,dest:0,nuevo:1,
 tag:"Ramos, plantas y regalos con entrega en el día",
 desc:"Arreglos florales para cada ocasión: cumpleaños, aniversarios, eventos y homenajes. Armamos tu ramo a pedido y entregamos en Junín el mismo día.",
 dir:"Pellegrini 390",zona:"Centro",tel:"+54 236 555-0105",wa:"+54 9 236 555-0105",ig:"@floreriapetalo.demo",fb:"Florería Pétalo",web:"",
 hor:[["Lunes a sábados","8:30 – 13:00 y 16:00 – 20:00"],["Domingos","9:00 – 12:30"]],
 pagos:["Efectivo","Transferencia","Mercado Pago","Débito"],
 cover:"1487530811176-3780de880c2d",gal:["1490750967868-88aa4486c946","1561181286-d3fee7d55364","1468327768560-75b778cbb551","1455659817273-f96807779a8a"],
 prod:[["Ramo de estación","Flores frescas variadas","$18.500","💐"],["Rosas x12","Rojas o rosadas","$26.000","🌹"],["Planta de interior","Maceta incluida","Desde $9.800","🪴"],["Centro de mesa","Para eventos","Desde $15.000","🌼"],["Caja regalo","Flores + chocolates","$32.000","🎁"],["Envío en Junín","Mismo día","$2.500","🛵"]],
 posts:[{t:"producto",w:"Hace 3 h",txt:"Ya está disponible el Ramo Navidad con ruscus, rosas y ramas de pino. 🎄",img:0,pn:"Ramo Navidad",pp:"$24.000",l:68,k:11},
  {t:"foto",w:"Hace 2 días",txt:"Hoy fue día de bodas. Gracias a las parejas que confiaron en nosotras. 💍",img:2,l:119,k:17},
  {t:"evento",w:"Hace 5 días",txt:"Armá tu propia corona navideña con flores secas. Se lleva todo lo necesario.",en:"Taller de coronas navideñas",d:"17",m:"DIC",lg:"Florería Pétalo · 17 hs",l:44,k:8}]},
{id:"cuervo",n:"Barbería Don Cuervo",cat:"Belleza",ico:"✂️",c:["#495057","#1c1f22"],v:1,dest:0,nuevo:1,
 tag:"Corte clásico, barba y afeitado a navaja",
 desc:"Barbería de estilo clásico con turnos por WhatsApp. Cortes, perfilado de barba, afeitado con toalla caliente y productos de cuidado masculino.",
 dir:"Mitre 622",zona:"Centro",tel:"+54 236 555-0106",wa:"+54 9 236 555-0106",ig:"@doncuervo.demo",fb:"Barbería Don Cuervo",web:"",
 hor:[["Martes a viernes","10:00 – 20:00"],["Sábados","9:00 – 18:00"],["Domingos y lunes","Cerrado"]],
 pagos:["Efectivo","Débito","Mercado Pago","Transferencia"],
 cover:"1503951914875-452162b0f3f1",gal:["1585747860715-2ba37e788b70","1599351431202-1e0f0137899a","1621605815971-fbc98d665033","1605497788044-5a32c7078486"],
 prod:[["Corte clásico","Con lavado y peinado","$8.500","✂️"],["Perfilado de barba","Con toalla caliente","$6.000","🧔"],["Corte + barba","Combo","$12.500","⭐"],["Afeitado a navaja","Ritual completo","$9.000","🪒"],["Cera y aceite de barba","Línea propia","Desde $7.500","🧴"],["Corte infantil","Hasta 10 años","$6.500","👦"]],
 posts:[{t:"promo",w:"Hace 1 día",txt:"Combo corte + barba con un descuento especial de inauguración, de martes a jueves.",big:"20% OFF",sm:"Martes a jueves",l:92,k:21},
  {t:"foto",w:"Hace 3 días",txt:"Fade bajo con perfilado. Turnos disponibles para esta semana por WhatsApp.",img:1,l:58,k:6},
  {t:"evento",w:"Hace 1 semana",txt:"Cortamos gratis a quienes traigan alimentos no perecederos. Todo va a comedores de Junín.",en:"Jornada solidaria de cortes",d:"19",m:"DIC",lg:"Barbería Don Cuervo · 10 a 16 hs",l:140,k:25}]}
];
const TIPOS={texto:"📝 Novedad",foto:"📷 Foto",video:"🎬 Video",producto:"🆕 Nuevo producto",promo:"🏷️ Promoción",horario:"⏰ Cambio de horario",evento:"📅 Evento",aniversario:"🎉 Aniversario"};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cv=c=>`--c1:${c.c[0]};--c2:${c.c[1]}`,imgSrc=(c,i)=>U(i==="c"?c.cover:c.gal[i],800);
const logo=(c,s)=>`<span class="logo" style="${cv(c)};${s?`--s:${s}px`:""}" aria-hidden="true">${c.ico}</span>`;
const ok=c=>c.v?'<span class="ok" title="Comercio verificado">✓</span>':"";
function toast(m){let n=$(".notice");if(!n){n=document.createElement("div");n.className="notice";document.body.appendChild(n)}n.textContent=m;n.classList.add("show");clearTimeout(n._t);n._t=setTimeout(()=>n.classList.remove("show"),2400)}
function post(c,p,link=true){
 const med=(extra="")=>`<div class="media" style="${cv(c)}"><img loading="lazy" src="${imgSrc(c,p.img)}" alt="">${extra}</div>`;
 let b=`<p class="post-t">${p.txt}</p>`;
 if(p.t==="foto")b+=med();
 if(p.t==="video")b+=med(`<div class="play"><i>▶</i></div><span class="dur">${p.dur}</span>`);
 if(p.t==="producto")b+=med()+`<div class="prod" style="margin-top:14px"><div><span>NUEVO</span><b>${p.pn}</b><em>${p.pp}</em></div><button class="ghost" data-t="Consulta enviada (demo)">Consultar</button></div>`;
 if(p.t==="promo")b+=`<div class="pbanner" style="${cv(c)}"><small>${p.sm}</small><div class="big">${p.big}</div></div>`;
 if(p.t==="horario")b=`<p class="post-t"><b>${p.txt}</b></p><div class="alert"><b>⏰ Nuevos horarios</b><br>${p.det.join("<br>")}</div>`;
 if(p.t==="evento")b+=`<div class="evt"><div class="date"><b>${p.d}</b><span>${p.m}</span></div><div><strong>${p.en}</strong><small>${p.lg}</small></div><button class="ghost" style="margin-left:auto;padding:8px 14px;font-size:12px" data-t="Te recordaremos el evento (demo)">Me interesa</button></div>`;
 if(p.t==="aniversario")b+=`<div class="anv"><div class="big">${p.yrs}</div><small>AÑOS JUNTOS</small></div>`;
 const h=link?`<a href="comercio.html?id=${c.id}">`:"<div>",e=link?"</a>":"</div>";
 return `<article class="post"><div class="post-h">${h}${logo(c)}${e}<div><b>${c.n}${ok(c)}</b><small>${p.w} · ${c.zona}</small></div><span class="tipo">${TIPOS[p.t]}</span></div>${b}
 <div class="post-f"><button class="act" data-like="${p.l}">♡ ${p.l}</button><button class="act" data-t="Comentarios disponibles próximamente">💬 ${p.k}</button><button class="act" data-t="Enlace copiado (demo)">↗ Compartir</button></div></article>`}
function shop(c,cls=""){
 return `<a class="shop ${cls}" href="comercio.html?id=${c.id}"><div class="cover" style="${cv(c)}"><img loading="lazy" src="${U(c.cover,800)}" alt="Portada de ${c.n}">${c.dest?'<span class="tag star">★ Destacado</span>':c.nuevo?'<span class="tag new">Nuevo</span>':""}</div>${logo(c)}
 <div class="shop-b"><h3>${c.n}${ok(c)}</h3><span class="cat">${c.cat} · ${c.zona}</span><p>${cls==="mini"?c.tag:c.desc}</p><div class="shop-f"><span>📍 ${c.dir}</span><span class="ghost">Ver perfil</span></div></div></a>`}
function nav(act){return `<div class="demo-bar"><b>Vista de diseño:</b> comercios, publicaciones y datos ficticios con fines demostrativos.</div>
<header class="topbar"><a class="brand" href="index.html"><span class="brand-mark"><span>⌖</span></span><span>Junín<em>360</em><small class="tagline">Junín en un solo lugar</small></span></a>
<button class="menu" aria-label="Menú" onclick="document.getElementById('nav').classList.toggle('open')">☰</button>
<nav id="nav"><a href="index.html">Inicio</a><a href="eventos.html">Eventos</a><a class="active" href="comercios.html">Comercios</a><a href="index.html#proyectos">Proyectos</a><a href="index.html#noticias">Noticias</a><a href="index.html#descubrir">Descubrí Junín</a><a class="login" href="index.html#ingresar">Ingresar ↗</a></nav></header>`}
const FOOT=`<footer><div><div class="footer-brand">Junín<em>360</em></div><div>Junín en un solo lugar</div></div><div class="social">◎ f ▶ ◉</div><div class="footer-links"><a href="index.html#proyectos">Sobre nosotros</a><a href="index.html#ingresar">Contacto</a><a href="index.html#terminos">Términos y condiciones</a></div><div>Junín, Buenos Aires ♡</div></footer>`;
document.addEventListener("error",e=>{if(e.target.tagName==="IMG")e.target.style.opacity=0},true);
document.addEventListener("click",e=>{
 const t=e.target.closest("[data-t]");if(t){e.preventDefault();toast(t.dataset.t)}
 const l=e.target.closest("[data-like]");if(l){const on=l.classList.toggle("liked"),n=+l.dataset.like+(on?1:0);l.textContent=(on?"♥ ":"♡ ")+n}});
