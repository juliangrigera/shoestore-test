# Shoestore (remake) — Gaia Shoes

Remake del [Shoestore original](https://github.com/juliangrigera/Shoestore) de
Julián Grigera (Pharo/Seaside), hecho en Node.js + Express + EJS para el
curso de UX de UM. Es un e-commerce de mentira ("dummy") pensado para que
los alumnos lo usen como sujeto de análisis: heurísticas, recorrido
cognitivo, test de usuario.

No hay base de datos externa — todo vive en memoria mientras el proceso
está corriendo (clientes, órdenes). El carrito vive en la sesión de cada
navegador. Alcanza y sobra para una jornada de curso; ver "Reiniciar datos"
más abajo para arrancar limpio entre bloques.

## Correr en local

```bash
npm install
npm start
```

Por defecto queda en `http://localhost:3000`.

## Deploy en Render

1. Subí este proyecto a un repo de GitHub tuyo.
2. En Render, "New +" → "Blueprint", conectá el repo. `render.yaml` ya
   deja todo configurado (Node, `npm install`, `npm start`, tier free).
3. Te va a pedir que definas `ADMIN_RESET_KEY` a mano (para el endpoint de
   reset, ver abajo) — poné cualquier clave que solo vos conozcas.
4. Para los días del curso en sí, te conviene pasar el servicio web a
   **Starter ($7/mes)** en vez de Free, así no se "duerme" a los 15 min de
   inactividad (el free tarda ~30-60s en despertar, molesto si un alumno
   está justo probando el sitio en vivo). Volvé a Free cuando termine el
   curso.

## Reiniciar datos entre bloques del curso

```
GET /admin/reset?key=TU_ADMIN_RESET_KEY
```

Borra todos los clientes registrados y todas las órdenes (no toca el
catálogo de productos, que es fijo). Útil para arrancar limpio antes de
cada actividad en vivo.

## Fricciones de UX — referencia para vos, no para los alumnos

Estas son intencionales, preservadas o adaptadas de los tres videos /
del código original. **No están documentadas en ningún lado visible del
sitio** — esto es solo para que tengas la lista a mano.

| # | Dónde | Qué pasa | Por qué está | Heurística / método relacionado |
|---|-------|----------|--------------|----------------------------------|
| 1 | Header (todo el sitio) | El form de login (email + password) está en la misma lista de navegación que "SignUp", justo antes. Fácil escribir el email pensando que es para registrarse. | Preservado tal cual del video de Registro y del código original (`ShoestoreRootView>>renderTopHeaderOn:`). | Heurística 4 (consistencia y estándares) / affordance ambiguo. |
| 2 | Página de producto → "add to cart" | La única confirmación es el contador del header, visible solo un instante tras el reload de página (vuelve al tope). Fácil no verlo y hacer doble click, terminando con 2 unidades. | Preservado tal cual del video de Carrito. | Heurística 1 (visibilidad del estado del sistema). |
| 3 | Carrito → "Remove from cart" | Saca la línea completa, no se puede bajar de N a N-1. | Preservado tal cual del video de Carrito. | Heurística 3 (control y libertad del usuario). |
| 4 | Confirmación de orden | Solo dice "Order Successful", sin número de orden ni resumen. | Preservado del video de Checkout / del original. Instrucciones para mostrar el detalle en `docs/mostrar-resumen-de-orden.md`. | Heurística 1 / 10. |
| 5 | Contador del header durante checkout | ~~Mostraba 0 productos aunque había 1 en la compra~~ — **arreglado**, ahora es preciso en todo el flujo. | Julián confirmó que era un bug no intencional del sitio viejo, no una lección. | — |
| 6 | Año de vencimiento en el pago | ~~Quedaba en un año fijo ya vencido (2016-2018)~~ — **arreglado**, ahora el dropdown se genera dinámicamente desde el año actual. | Ídem anterior: bug no intencional. | — |

Si en algún momento querés sumar, sacar o ajustar alguna fricción, avisame
y lo actualizamos entre los dos — todo el código está comentado en los
puntos relevantes (buscá "A propósito" en `src/`).

## Estructura del proyecto

```
server.js                  punto de entrada
src/
  data/
    products.js             catálogo (seed, en memoria)
    store.js                clientes, carritos (por sesión), órdenes
  routes/
    index.js                home, búsqueda
    products.js              colecciones, detalle, add-to-cart
    cart.js                  carrito, remove
    checkout.js              envío → pago → confirmación
    auth.js                  login (header), registro, logout
  views/                    templates EJS
  public/                   CSS y JS estático
docs/
  mostrar-resumen-de-orden.md   cómo activar el detalle de la orden
render.yaml                  blueprint de deploy
```

## Catálogo

8 productos placeholder (marcas ficticias, sin fotos reales — son bloques
de color con el nombre de la marca) inspirados en el catálogo del sitio
original. Están en `src/data/products.js`, agregar/editar productos es
directo (no hace falta tocar rutas ni vistas).
