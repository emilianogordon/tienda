// ============================================================
// CONFIGURACIÓN: este es el único archivo que editás.
// Nombres, precios, secciones y links de Mercado Pago van acá.
// ============================================================

const MARCA = {
  nombre: "Puñal",
  frase: "Pedi tu presupuesto",          // barra negra superior
  whatsapp: "5492920276985",               // código de país + área + número, sin + ni espacios
  email: "punialestudio@gmail.com",
  instagram: "punialestudio"
};

const TALLES = ["S", "M", "L", "XL"]; // talles de las remeras (se puede pisar por producto con `talles`)

// Remeras base. Todas las remeras son la misma; solo cambia la estampa.
// tinta: "oscura" va sobre remera clara, "clara" va sobre remera oscura.
const BASES = {
  Crema: { imagen: "img/base-crema.webp", tinta: "oscura" },
  Negra: { imagen: "img/base-negra.webp", tinta: "clara" }
};
const ASPECTO_BASE = "1084 / 1119"; // ancho / alto de las imágenes base

// Secciones de la home, en orden. Una sección sin productos no se muestra ni aparece en el menú.
//   categoria: muestra los productos con esa categoria.
//   novedad:   muestra los productos con novedad: true.
//   oferta:    muestra automáticamente los productos con precioAnterior mayor al precio.
const SECCIONES = [
  { id: "remeras",   titulo: "Remeras",   categoria: "Remeras" },
  { id: "novedades", titulo: "Novedades", novedad: true },
  { id: "impresiones",  titulo: "Impresiones",  categoria: "Impresiones" },
  { id: "fanzines",  titulo: "Fanzines",  categoria: "Fanzines" },
  { id: "servicios", titulo: "Servicios", categoria: "Servicios" },
  { id: "ofertas",   titulo: "Ofertas",   oferta: true }
];

// ------------------------------------------------------------
// PRODUCTOS: campos
//   nombre, categoria, descripcion
//   precio:        número (30000) o null. Con null la tarjeta dice "Consultar" y solo hay botón de WhatsApp.
//   precioAnterior: opcional. Si es mayor que precio, se muestra tachado con etiqueta "% OFF" y el
//                   producto entra solo en la sección Ofertas.
//   novedad:       true lo muestra también en Novedades.   sinStock: true lo marca como agotado.
//   mp:            link de Mercado Pago. Un texto (mismo link para todo) o un objeto con un link por
//                  variante: { "Crema-S": "https://...", "Negra-M": "https://..." }. Sin link = botón desactivado.
//
//   Solo remeras:
//   estampa:  archivo (sin sufijo) de img/estampas/ + x, y, ancho en % de la remera base.
//   colores:  remeras base que se ofrecen (alternan solas en la home).
//   giro:     grados de inclinación en la home (0 = derecha).
//   talles:   opcional, pisa TALLES.
//
//   Resto de los productos (fanzines, impresiones, servicios):
//   imagen: ruta de la foto.   alt: descripción de la imagen.
//   boton:  texto del botón de WhatsApp.   mensaje: texto que llega por WhatsApp.
// ------------------------------------------------------------
const DESCRIPCION_REMERA = "Remera de algodón. Estampa en serigrafía.";

const PRODUCTOS = [
  // ---------- Remeras ----------
  {
    id: "escorpion", nombre: "Escorpión", categoria: "Remeras", precio: 30000, giro: -5,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "escorpion", x: 39.85, y: 29.8, ancho: 19.93 },
    colores: ["Crema", "Negra"], mp: {}
  },
  {
    id: "lester-eliza", nombre: "Lester y Eliza", categoria: "Remeras", precio: 30000, giro: 0,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "lester-eliza", x: 32.62, y: 30.44, ancho: 32.88 },
    colores: ["Crema", "Negra"], mp: {}
  },
  {
    id: "squish", nombre: "Squish", categoria: "Remeras", precio: 30000, giro: 4,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "squish", x: 37.38, y: 30.71, ancho: 27.73 },
    colores: ["Crema", "Negra"], mp: {}
  },
  {
    id: "ecstasy", nombre: "Ecstasy", categoria: "Remeras", precio: 30000, giro: 0,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "ecstasy", x: 39.32, y: 22.84, ancho: 20.94 },
    colores: ["Crema", "Negra"], mp: {}
  },
  {
    id: "hi-how-are-you", nombre: "Hi, How Are You", categoria: "Remeras", precio: 30000, giro: -6,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "hi-how-are-you", x: 36.67, y: 19.99, ancho: 32.98 },
    colores: ["Crema", "Negra"], mp: {}
  },
  {
    id: "hello-kitty", nombre: "Hello Kitty", categoria: "Remeras", precio: 30000, giro: 0,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "hello-kitty", x: 38.14, y: 34.51, ancho: 23.24 },
    colores: ["Crema", "Negra"], mp: {}
  },

  // ---------- Impresos (precios a definir: con null dice "Consultar") ----------
  {
    id: "stickers", nombre: "Pack de stickers", categoria: "Impresiones", precio: null,
    descripcion: "Pack de stickers de Puñal.",
    imagen: "img/stickers.webp",
    alt: "Pack de stickers de Puñal: osos ilustrados en una bolsita con cabecera rosa",
    mp: ""
  },
  {
    id: "afiche", nombre: "Afiche", categoria: "Impresiones", precio: null,
    descripcion: "Afiche ilustrado.",
    imagen: "img/afiche.webp",
    alt: "Afiche ilustrado de dos osos corriendo, en blanco y negro",
    mp: ""
  },

  // ---------- Servicios ----------
  {
    id: "serigrafia", nombre: "Serigrafía", categoria: "Servicios", precio: null,
    descripcion: "Logos, diseño, remeras (y lo que quieras). Impresiones sobre papeles y telas. Estudio de serigrafía 24 hs. Pedí tu presupuesto.",
    imagen: "img/serigrafia.webp",
    alt: "Volante de serigrafía de Puñal: logos, diseño, remeras y lo que quieras; impresiones sobre papeles y telas",
    boton: "Pedir presupuesto",
    mensaje: "Hola! Quiero pedir presupuesto de serigrafía."
  }
];
