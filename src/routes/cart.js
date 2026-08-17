const express = require('express');
const router = express.Router();
const store = require('../data/store');

router.get('/', (req, res) => {
  res.render('cart', {
    lines: store.cartLines(req.session),
    total: store.cartTotal(req.session),
  });
});

// Fricción deliberada (preservada del original): esto saca la línea
// COMPLETA del carrito. No hay forma de bajar de 2 a 1 unidades sin sacar
// todo y volver a agregar.
router.post('/remove', (req, res) => {
  store.removeFromCart(req.session, req.body.productId);
  res.redirect('/cart');
});

module.exports = router;
