const express = require('express');
const router = express.Router();
const store = require('../data/store');

function requireNonEmptyCart(req, res, next) {
  if (store.cartCount(req.session) === 0) {
    return res.redirect('/cart');
  }
  next();
}

// Paso 1: envío
router.get('/', requireNonEmptyCart, (req, res) => {
  res.render('checkout-shipping', {
    shipping: req.session.checkoutShipping || {},
    errors: {},
  });
});

router.post('/shipping', requireNonEmptyCart, (req, res) => {
  const { street, city, country } = req.body;
  const errors = {};
  if (!street) errors.street = 'Requerido';
  if (!city) errors.city = 'Requerido';
  if (!country) errors.country = 'Requerido';

  if (Object.keys(errors).length) {
    return res.render('checkout-shipping', { shipping: req.body, errors });
  }

  req.session.checkoutShipping = { street, city, country };
  res.redirect('/checkout/payment');
});

// Paso 2: pago
router.get('/payment', requireNonEmptyCart, (req, res) => {
  if (!req.session.checkoutShipping) return res.redirect('/checkout');
  const currentYear = new Date().getFullYear();
  // Arreglo deliberado respecto del original: el rango de años se genera en
  // vivo a partir de hoy, así nunca puede quedar mostrando por defecto un
  // año ya vencido (eso era un bug real del sitio viejo, no una fricción a
  // propósito).
  const years = Array.from({ length: 11 }, (_, i) => currentYear + i);
  res.render('checkout-payment', {
    payment: {},
    errors: {},
    years,
    months: Array.from({ length: 12 }, (_, i) => i + 1),
  });
});

router.post('/payment', requireNonEmptyCart, (req, res) => {
  if (!req.session.checkoutShipping) return res.redirect('/checkout');
  const { cardHolder, cardNumber, cvv, month, year } = req.body;
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 11 }, (_, i) => currentYear + i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  const errors = {};
  if (!cardHolder) errors.cardHolder = 'Requerido';
  if (!cardNumber || cardNumber.replace(/\s/g, '').length < 12) errors.cardNumber = 'Número inválido';
  if (!cvv || !/^\d{3,4}$/.test(cvv)) errors.cvv = 'CVV inválido';

  if (Object.keys(errors).length) {
    return res.render('checkout-payment', { payment: req.body, errors, years, months });
  }

  const lines = store.cartLines(req.session);
  const total = store.cartTotal(req.session);
  const order = store.createOrder({
    customerId: req.session.customerId || null,
    lines,
    total,
    shipping: req.session.checkoutShipping,
    payment: { cardHolder, cardNumber, month, year },
  });

  store.clearCart(req.session);
  delete req.session.checkoutShipping;

  res.redirect(`/checkout/confirmation/${order.id}`);
});

router.get('/confirmation/:id', (req, res) => {
  const order = store.findOrder(req.params.id);
  if (!order) return res.status(404).render('404');
  res.render('checkout-confirmation', { order });
});

module.exports = router;
