const express = require('express');
const router = express.Router();
const products = require('../data/products');

router.get('/', (req, res) => {
  res.render('home', {
    featured: products.featured(),
    discounted: products.discounted(),
  });
});

router.get('/search', (req, res) => {
  const q = req.query.q || '';
  res.render('search-results', {
    query: q,
    results: products.search(q),
  });
});

module.exports = router;
