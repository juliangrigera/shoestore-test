# Mostrar resumen en la confirmación de orden

Por defecto `checkout-confirmation.ejs` no muestra nada más que "Order
Successful" (a propósito, para preservar el hallazgo de heurística 1/10 que
tiene el sitio original). Si en algún momento querés mostrar el detalle,
pegá esto debajo del `<h1>` en `src/views/checkout-confirmation.ejs`:

```ejs
<div class="order-summary">
  <p>Orden #<%= order.id %></p>
  <ul>
    <% order.lines.forEach(function(l) { %>
      <li><%= l.quantity %> x <%= l.productName %> — $<%= l.subtotal.toFixed(2) %></li>
    <% }) %>
  </ul>
  <p>Total: $<%= order.total.toFixed(2) %></p>
</div>
```

`order` ya viaja completo desde la ruta (`src/routes/checkout.js`), no hace
falta tocar nada más.
