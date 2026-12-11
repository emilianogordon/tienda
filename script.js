const $ = id => document.getElementById(id);
const fmt = n => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", minimumFractionDigits: 2 }).format(n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const wsp = texto => `https://wa.me/${MARCA.whatsapp}` + (texto ? `?text=${encodeURIComponent(texto)}` : "");
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.style.setProperty("--aspecto-base", ASPECTO_BASE);

// ---------- Marca y contacto ----------
$("frase").textContent = MARCA.frase;
$("btn-wsp").href = wsp();
$("f-wsp").href = wsp();
$("f-mail").href = `mailto:${MARCA.email}`;
$("f-mail").textContent = MARCA.email;
$("f-ig").href = `https://instagram.com/${MARCA.instagram}`;
$("f-ig").textContent = `@${MARCA.instagram}`;
$("f-arrep").href = `mailto:${MARCA.email}?subject=${encodeURIComponent("Botón de arrepentimiento")}&body=${encodeURIComponent("Nombre completo:\nEmail de la compra:\nTeléfono:\nProducto:\nMotivo:")}`;

// ---------- Helpers de producto ----------
const tienePrecio = p => typeof p.precio === "number";
const enOferta = p => tienePrecio(p) && p.precioAnterior > p.precio;
const descuento = p => Math.round((1 - p.precio / p.precioAnterior) * 100);
const coloresDe = p => (p.estampa ? (p.colores || []).filter(c => BASES[c]) : []);
const tallesDe = p => p.talles || (p.estampa ? TALLES : []);

function precioHTML(p) {
  if (!tienePrecio(p)) return "<strong>Consultar</strong>";
  return (enOferta(p) ? `<s>${fmt(p.precioAnterior)}</s> ` : "") + `<strong>${fmt(p.precio)}</strong>`;
}
function linkMP(p, color, talle) {
  if (!tienePrecio(p)) return "";
  if (typeof p.mp === "string") return p.mp;
  return (p.mp && p.mp[[color, talle].filter(Boolean).join("-")]) || "";
}

const IZQ = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const DER = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

function capasHTML(p, idx, conGiro) {
  const colores = coloresDe(p);
  let capas = "";
  if (colores.length) {
    capas = colores.map((c, i) => {
      const base = BASES[c], e = p.estampa;
      return `<span class="remera${i === idx ? " activa" : ""}"><img class="base" src="${esc(base.imagen)}" alt="" loading="lazy"><img class="estampa" src="img/estampas/${esc(e.archivo)}-${base.tinta}.png" alt="" style="left:${e.x}%;top:${e.y}%;width:${e.ancho}%" loading="lazy"></span>`;
    }).join("");
  } else if (p.imagen) {
    capas = `<img class="plana" src="${esc(p.imagen)}" alt="${esc(p.alt || p.nombre)}" loading="lazy">`;
  }
  const g = conGiro && colores.length && p.giro ? ` style="--giro:${p.giro}deg;--escala:.94"` : "";
  const rol = colores.length ? ` role="img" aria-label="${esc(p.nombre)}, remera"` : "";
  return `<span class="capas"${g}${rol}>${capas}</span>`;
}
function flechasHTML(p) {
  return coloresDe(p).length > 1
    ? `<button class="flecha izq" type="button" aria-label="Ver otro color">${IZQ}</button><button class="flecha der" type="button" aria-label="Ver otro color">${DER}</button>`
    : "";
}

// ---------- Tarjetas y secciones ----------
let contador = 0;
function crearTarjeta(p) {
  const n = contador++;
  const L = coloresDe(p).length;
  const estado = { idx: L ? n % L : 0 };            // arranca alternando crema/negra, como tablero
  const el = document.createElement("article");
  el.className = "tarjeta" + (p.sinStock ? " agotado" : "");
  el.dataset.nombre = norm(p.nombre);
  const etiqueta = enOferta(p) ? `<span class="etiqueta">${descuento(p)}% OFF</span>` : "";
  el.innerHTML = `
    <div class="visor">
      <button class="foto" type="button" aria-label="Ver ${esc(p.nombre)}">${capasHTML(p, estado.idx, true)}${etiqueta}${p.sinStock ? '<span class="sello">SIN STOCK</span>' : ""}</button>
      ${flechasHTML(p)}
    </div>
    <div class="linea"><h3>${esc(p.nombre)}</h3><span class="precio">${precioHTML(p)}</span></div>
    <button class="mas" type="button">Ver más</button>`;

  const capas = [...el.querySelectorAll(".remera")];
  let pausaTarjeta = false, pausaDialogo = false, detenido = false, timer = null;
  const mostrar = i => {
    if (!L) return;
    estado.idx = (i + L) % L;
    capas.forEach((c, k) => c.classList.toggle("activa", k === estado.idx));
  };
  const api = { estado, mostrar, pausar: v => { pausaDialogo = v; } };

  el.querySelectorAll(".flecha").forEach(b => b.addEventListener("click", () => {
    detenido = true; clearInterval(timer);            // si el cliente toma el control, deja de correr solo
    mostrar(estado.idx + (b.classList.contains("izq") ? -1 : 1));
  }));
  if (L > 1 && !sinMovimiento) {
    setTimeout(() => {
      if (detenido) return;
      timer = setInterval(() => { if (!pausaTarjeta && !pausaDialogo && !document.hidden) mostrar(estado.idx + 1); }, 4200);
    }, 800 + n * 700);                                 // cada tarjeta cambia en un momento distinto
    el.addEventListener("mouseenter", () => { pausaTarjeta = true; });
    el.addEventListener("mouseleave", () => { pausaTarjeta = false; });
    el.addEventListener("focusin", () => { pausaTarjeta = true; });
    el.addEventListener("focusout", () => { pausaTarjeta = false; });
  }
  el.querySelectorAll(".foto, .mas").forEach(b => b.addEventListener("click", () => abrirDetalle(p, api)));
  return el;
}

const menu = [];
SECCIONES.forEach(s => {
  const items = PRODUCTOS.filter(p => s.novedad ? p.novedad : s.oferta ? enOferta(p) : p.categoria === s.categoria);
  if (!items.length) return;
  const sec = document.createElement("section");
  sec.className = "seccion";
  sec.id = s.id;
  sec.innerHTML = `<div class="titulo"><h2>${esc(s.titulo)}</h2><span class="barra"></span></div><div class="grilla"></div>`;
  items.forEach(p => sec.querySelector(".grilla").appendChild(crearTarjeta(p)));
  $("secciones").appendChild(sec);
  menu.push(`<a href="#${s.id}">${esc(s.titulo)}</a>`);
});
$("menu-secciones").innerHTML = menu.join("");

// ---------- Búsqueda ----------
$("btn-buscar").addEventListener("click", () => {
  const b = $("buscador");
  b.hidden = !b.hidden;
  if (!b.hidden) $("q").focus();
});
$("q").addEventListener("input", () => {
  const q = norm($("q").value.trim());
  let total = 0;
  document.querySelectorAll(".seccion").forEach(sec => {
    let visibles = 0;
    sec.querySelectorAll(".tarjeta").forEach(t => {
      const ok = !q || t.dataset.nombre.includes(q);
      t.hidden = !ok;
      if (ok) visibles++;
    });
    sec.hidden = visibles === 0;
    total += visibles;
  });
  $("vacio").hidden = total > 0;
});

// ---------- Detalle ----------
const dlg = $("detalle");
let alCerrar = null;
function setLink(a, url) {
  if (url) { a.href = url; a.removeAttribute("aria-disabled"); }
  else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); }
}

function abrirDetalle(p, api) {
  const colores = coloresDe(p), L = colores.length, talles = tallesDe(p);
  const consulta = !tienePrecio(p);
  let idx = api ? api.estado.idx : 0;                 // arranca en el color que se veía en la tarjeta

  $("det-nombre").textContent = p.nombre;
  $("det-desc").textContent = p.descripcion || "";
  $("det-lista").innerHTML = precioHTML(p) + (enOferta(p) ? ` <span class="etiqueta-fija">${descuento(p)}% OFF</span>` : "");
  $("det-img").innerHTML = `<div class="visor siempre"><div class="foto">${capasHTML(p, idx, false)}</div>${flechasHTML(p)}</div>`;
  $("det-talle").innerHTML = talles.map(t => `<option>${esc(t)}</option>`).join("");
  $("det-talle-label").hidden = !talles.length;
  $("det-botones").hidden = !!p.sinStock || consulta;
  $("det-sinstock").hidden = !p.sinStock;
  $("det-wsp").textContent = p.boton || "Consultar por WhatsApp";
  $("det-wsp").classList.toggle("principal", consulta || !!p.sinStock);

  function actualizar() {
    const color = L ? colores[idx] : "";
    const talle = talles.length ? $("det-talle").value : "";
    $("det-img").querySelectorAll(".remera").forEach((c, k) => c.classList.toggle("activa", k === idx));
    $("det-sr").textContent = color ? `Color: ${color}` : "";
    setLink($("det-mp"), linkMP(p, color, talle));
    const variante = [color, talle && `talle ${talle}`].filter(Boolean).join(", ");
    $("det-wsp").href = wsp(p.mensaje || `Hola! Quiero consultar por: ${p.nombre}${variante ? ` (${variante})` : ""}.`);
  }
  $("det-img").querySelectorAll(".flecha").forEach(b => b.addEventListener("click", () => {
    idx = (idx + (b.classList.contains("izq") ? -1 : 1) + L) % L;
    if (api) api.mostrar(idx);
    actualizar();
  }));
  $("det-talle").onchange = actualizar;
  actualizar();

  if (api) api.pausar(true);
  alCerrar = () => { if (api) api.pausar(false); };
  dlg.showModal();
}

$("cerrar").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => { if (alCerrar) alCerrar(); alCerrar = null; });
