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


## V7
El mensaje automático de WhatsApp y el mensaje copiado incluyen nombres, cantidades e importes sin emojis automáticos. Los emojis visuales del sitio se mantienen.

## Ruleta promocional

Se añadió una sección entre Novedades y Contacto, con SVG animado, botón Girar, resultado y confeti. El disco gira de forma independiente.

- `ruleta.css`: estilos del componente.
- `ruleta.js`: dibujo de segmentos, selección ponderada, animación y resultado.
- `catalogo.js`: `STORE.wheel` define las opciones, colores, pesos y mensajes. `enabled: false` oculta la sección. Los pesos son relativos y no cambian el tamaño visual de las porciones. Si todos los pesos son iguales, cada segmento tiene la misma probabilidad.
- `index.html`: sección y enlace de navegación.

La versión entregada usa `demo: true`. Los premios son ejemplos, no cupones válidos. Los giros son ilimitados y no se requiere compra. No se añade descuento automáticamente al carrito. Antes de lanzar una promoción real, define condiciones, probabilidades y límites de participación; si los premios tienen valor, valida la elegibilidad y los canjes en un backend. El cliente puede manipular los resultados locales.

Los tres productos siguen a $1.00 y el número de WhatsApp permanece configurado.

## V9
Mascotas detrás del disco, patas independientes sobre el aro fijo. Ajustes de escritorio y móvil. Pesos: 0, 2, 1, 5, 1, 1, 2, 30 (total 42). Se muestran las probabilidades reales en un desplegable. Modo demostración conservado; no genera premios canjeables ni modifica el pedido.

## V10 — Código de participación y cartel de resultado
- En `catalogo.js`, `wheel.initialCode: 11111` configura el código inicial. Después de aceptar un código, se guarda el siguiente antes de girar (11112, 11113, etc.). El resultado «Volver a intentar» también consume el código.
- El contador persiste al recargar mediante localStorage. Con Web Locks se coordinan pestañas del mismo origen en navegadores compatibles. No es seguridad real: el código es visible en JavaScript, es predecible y puede reiniciarse borrando almacenamiento o usando otro navegador. No hay contador compartido entre clientes. No usar para premios reales sin validación del servidor y códigos aleatorios de un solo uso.
- Se mantiene `demo: true` y las probabilidades de V9. No aplica premios automáticamente al carrito.
- El cartel aparece sobre la ruleta al finalizar el giro; Continuar lo cierra y habilita la entrada del siguiente código. Los códigos inválidos no consumen giros.
- Ejecuta con Live Server (mismo origen para conservar los códigos). No se requiere instalar dependencias.

## V11 — Frutileta Arcade
- `arcade.html`, `arcade.css` y `arcade.js`: página independiente accesible desde el menú «Arcade». Sin dependencias.
- Controles: flechas/A-D, espacio para disparar, P para pausar. En móvil arrastra la nave (disparo automático al arrastrar) o usa los botones táctiles.
- Tres pilotos estéticos y tres niveles de dificultad; cuatro oleadas y un jefe final. Récord por dificultad guardado localmente. No hay premios canjeables ni ranking global.
- La ruleta mantiene el código incremental local y ahora tiene 12 segmentos. Los pesos totales se conservan y el detalle de probabilidades agrupa los segmentos repetidos. El premio de peso cero no sale.
