const express = require('express');
const session = require('express-session');
const path = require('path');

const store = require('./src/data/store');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_RESET_KEY = process.env.ADMIN_RESET_KEY || 'ux-um-2026';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'src/public')));

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'shoestore-um-dev-secret',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 * 8 }, // 8hs, alcanza para una jornada de curso
  })
);

// Datos disponibles en todas las vistas: sesión de cliente + estado del carrito.
app.use((req, res, next) => {
  res.locals.customer = req.session.customerId
    ? store.allCustomers().find((c) => c.id === req.session.customerId) || null
    : null;
  res.locals.cartCount = store.cartCount(req.session);
  res.locals.currentPath = req.path;
  next();
});

app.use('/', require('./src/routes/index'));
app.use('/products', require('./src/routes/products'));
app.use('/cart', require('./src/routes/cart'));
app.use('/checkout', require('./src/routes/checkout'));
app.use('/', require('./src/routes/auth'));

// Reset administrativo simple, para arrancar limpio entre bloques del curso.
// GET /admin/reset?key=...
app.get('/admin/reset', (req, res) => {
  if (req.query.key !== ADMIN_RESET_KEY) {
    return res.status(403).send('Clave inválida.');
  }
  store.resetAll();
  req.session.destroy(() => {
    res.send('Datos reiniciados (clientes, órdenes). Cerrá esta pestaña y volvé a entrar.');
  });
});

app.use((req, res) => {
  res.status(404).render('404');
});

app.listen(PORT, () => {
  console.log(`Shoestore remake escuchando en http://localhost:${PORT}`);
});
