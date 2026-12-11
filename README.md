# Puñal: tienda

Sitio estático. Todo se configura en `productos.js`. Pago con Mercado Pago y consulta por WhatsApp.

## Archivos
- `index.html`: estructura.
- `style.css`: estilos.
- `productos.js`: marca, contacto, secciones, productos, precios y links de Mercado Pago.
- `script.js`: lógica (tarjetas, cambio de color, búsqueda, ventana de detalle).
- `img/logo.png`: logo con fondo transparente.
- `img/base-crema.webp`, `img/base-negra.webp`: la remera base, sin estampa.
- `img/estampas/`: cada estampa en dos versiones, `-oscura` (para remera clara) y `-clara` (para remera oscura).
- `img/stickers.webp`, `img/afiche.webp`, `img/serigrafia.webp`: imágenes de impresos y servicios.
- `favicon.ico`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `site.webmanifest`: ícono del sitio.

## Secciones
Se definen en `SECCIONES`. Una sección sin productos no se muestra ni aparece en el menú.
- Remeras, Impresos, Fanzines, Servicios: los productos se asignan con `categoria`.
- Novedades: productos con `novedad: true`.
- Ofertas: automática. Entra todo producto con `precioAnterior` mayor que `precio`.

## Remeras
Todas son la misma foto base. La estampa se superpone con CSS usando `x`, `y` y `ancho` (en % de la imagen base).
- En la home cada remera alterna sola entre crema y negra, cada una en un momento distinto. Hay flechitas transparentes para cambiar a mano; al usarlas, esa remera deja de cambiar sola.
- `giro` inclina la remera en la home (grados; 0 = derecha). En el detalle siempre se ve derecha.
- El color que se compra es el que se está viendo. Solo se elige el talle.

## Cargar un producto
- **Remera nueva:** poné `nombre-oscura.png` y `nombre-clara.png` en `img/estampas/` (PNG transparente, solo la tinta), copiá un bloque de remera y ajustá `estampa`.
- **Fanzine, impreso o servicio:** subí la foto a `img/` y copiá un bloque con `imagen` y `alt`.
- **Sin precio:** `precio: null` muestra "Consultar" y deja solo el botón de WhatsApp. `boton` y `mensaje` personalizan el botón y el mensaje.
- **Oferta:** agregá `precioAnterior: 30000` y poné el precio rebajado en `precio`.

## Links de Mercado Pago
- Un solo link para todas las variantes: `mp: "https://..."`.
- Un link por variante: `mp: { "Crema-S": "https://...", "Negra-M": "https://..." }`.
- Variante sin link: el botón queda desactivado.

## Probar en local
Abrí `index.html` en el navegador.

## Publicar
Cloudflare Pages o Netlify: sin build command, directorio de salida `/`.
