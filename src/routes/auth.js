const express = require('express');
const router = express.Router();
const store = require('../data/store');

// El form de login del HEADER (email + password) manda acá. A propósito
// vive en el mismo <ul> de navegación que el link "SignUp", justo antes -
// esa es la fricción del video de Registro: dos affordances muy distintas
// (loguearse vs. crear cuenta) compitiendo visualmente en el mismo lugar.
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const customer = store.authenticate(email, password);
  if (customer) {
    req.session.customerId = customer.id;
  }
  // No mostramos error si falla: igual que el original, vuelve a la misma
  // página tal cual estaba. (Es otro hallazgo potencial de heurística 9 -
  // "ayudar a reconocer y recuperarse de errores" - si querés que lo
  // sumemos como fricción a propósito en vez de comportamiento neutro,
  // decime y le agrego un mensaje de error visible.)
  res.redirect(req.get('Referer') || '/');
});

router.post('/logout', (req, res) => {
  delete req.session.customerId;
  res.redirect(req.get('Referer') || '/');
});

router.get('/register', (req, res) => {
  res.render('register', { values: {}, errors: {} });
});

router.post('/register', (req, res) => {
  const { email, password, repeatPassword, name, phone } = req.body;
  const errors = {};

  const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '');

  if (!email) errors.email = 'Requerido';
  else if (!emailLooksValid) errors.email = 'El email no parece válido';
  else if (store.findCustomerByEmail(email)) errors.email = 'Ese email ya está registrado';

  if (!password) errors.password = 'Requerido';
  if (password && repeatPassword && password !== repeatPassword) {
    errors.repeatPassword = 'Las contraseñas no coinciden';
  }

  if (Object.keys(errors).length) {
    return res.render('register', { values: req.body, errors });
  }

  const customer = store.createCustomer({ email, password, name, phone });
  req.session.customerId = customer.id;
  res.render('register-success', { customer });
});

module.exports = router;
