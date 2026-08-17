const express = require('express');
const router = express.Router();
const products = require('../data/products');
const store = require('../data/store');

router.get('/', (req, res) => {
  const category = req.query.category || null;
  const list = category ? products.all().filter((p) => p.category === category) : products.all();
  res.render('collections', { products: list, category });
});

router.get('/:id', (req, res) => {
  const product = products.findById(req.params.id);
  if (!product) return res.status(404).render('404');
  res.render('product', { product });
});

// Fricción deliberada (preservada del original): esto hace un full-page
// reload de vuelta a la MISMA página de producto. La única confirmación de
// que el agregado funcionó es el contador "Shopping Cart (N)" del header,
// que queda arriba de todo justo cuando el usuario sigue con la vista en el
// botón. No hay toast, no hay animación, no hay mini-carrito. A propósito.
router.post('/:id/add-to-cart', (req, res) => {
  const product = products.findById(req.params.id);
  if (!product) return res.status(404).render('404');
  const { quantity } = req.body;
  store.addToCart(req.session, product.id, quantity);
  res.redirect(`/products/${product.id}`);
});

module.exports = router;
