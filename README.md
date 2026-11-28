# Frutileta — web de pedidos

Sitio estático, responsive y sin dependencias. Abre `index.html` directamente en Chrome, o ejecuta `python -m http.server 8000` en esta carpeta y entra en `http://localhost:8000`.

## Configuración antes de publicar
- WhatsApp configurado en `catalogo.js`: `593939601857`. El botón abre el chat con el pedido precargado; el cliente revisa y pulsa Enviar. Para cambiar el destinatario, edita `whatsapp` (solo dígitos en formato internacional).
- Confirma el nombre de Coqui, horarios, cobertura, redes y las descripciones de las mascotas. Los tres productos cuestan $0.75 por unidad. No se activó el combo de $2 del mockup como oferta real.
- Para agregar productos, duplica un objeto de `products`, usa un ID único y añade imágenes WebP en `assets/`. Cada producto tiene `featured`, `available`, `priceCents`, colores, imágenes y datos de mascota. El menú, carrusel y carrito se actualizan desde el catálogo. `null` significa precio pendiente.
- Las novedades se muestran solo si existe una promoción activa. Se puede usar `active:false` para ocultarlas.

## Publicación
Sube todos los archivos de esta carpeta a un repositorio GitHub. En Vercel, importa el repositorio con Framework Preset **Other**, sin comando de build ni dependencias; usa la raíz como salida. No hace falta servidor. Puedes cambiar el nombre del proyecto en Settings (sujeto a disponibilidad).

## Funcionalidades
Carrusel manual, swipe táctil y avance automático cuando está visible, colores por producto, transiciones suaves, catálogo modular, carrito local persistente, cantidades, eliminación, notas y mensaje de WhatsApp generado con codificación URL. El usuario debe enviar el mensaje en WhatsApp. No hay pagos, base de datos ni gestión de inventario en tiempo real. Los pedidos se confirman manualmente.

Versión 2: las tres mascotas y los tres vasos se generaron individualmente a partir de las referencias, con transparencia real, y se optimizaron como WebP. Se usan como capas independientes en el hero, el catálogo y el carrito. Los recursos de promociones y contacto conservan los mockups originales. Las mascotas son parte de la identidad de marca; los helados se ofrecen para personas, no para animales.

Versión 4: nueva marca Frutileta en la navegación, pie, título y mensajes de pedido. Se conservan los ajustes de composición del hero de la versión 3.

Versión 5: WhatsApp configurado para recibir los pedidos de Frutileta.

Versión 6: precio de $0.75 para todos los sabores actuales y emojis individuales en el mensaje de WhatsApp (🥭🍃🍉), con saludo 🐾.
