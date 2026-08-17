// Store en memoria (sin base de datos externa: alcanza para un sitio dummy
// que se reinicia cada tanto durante un curso). Los customers/orders viven
// mientras el proceso esté corriendo; el carrito vive en la sesión de cada
// usuario (express-session).

const products = require('./products');

let customers = [];
let orders = [];
let nextCustomerId = 1;
let nextOrderId = 1;

function resetAll() {
  customers = [];
  orders = [];
  nextCustomerId = 1;
  nextOrderId = 1;
}

// ---- Customers ----

function findCustomerByEmail(email) {
  if (!email) return null;
  return customers.find((c) => c.email.toLowerCase() === email.toLowerCase()) || null;
}

function createCustomer({ email, password, name, phone }) {
  const customer = {
    id: nextCustomerId++,
    email,
    password, // texto plano: sitio dummy, no usar como referencia de buenas prácticas
    name: name || '',
    phone: phone || '',
  };
  customers.push(customer);
  return customer;
}

function authenticate(email, password) {
  const c = findCustomerByEmail(email);
  if (c && c.password === password) return c;
  return null;
}

// ---- Cart (helpers que operan sobre req.session.cart) ----
// req.session.cart shape: { [productId]: quantity }

function getCart(session) {
  if (!session.cart) session.cart = {};
  return session.cart;
}

function cartLines(session) {
  const cart = getCart(session);
  return Object.entries(cart)
    .map(([productId, quantity]) => {
      const product = products.findById(productId);
      if (!product) return null;
      const unitPrice = product.discountPrice ?? product.price;
      return {
        product,
        quantity,
        unitPrice,
        subtotal: unitPrice * quantity,
      };
    })
    .filter(Boolean);
}

function cartCount(session) {
  const cart = getCart(session);
  return Object.values(cart).reduce((sum, q) => sum + q, 0);
}

function cartTotal(session) {
  return cartLines(session).reduce((sum, line) => sum + line.subtotal, 0);
}

function addToCart(session, productId, quantity) {
  const cart = getCart(session);
  const qty = Math.max(1, parseInt(quantity, 10) || 1);
  cart[productId] = (cart[productId] || 0) + qty;
}

function removeFromCart(session, productId) {
  const cart = getCart(session);
  delete cart[productId];
}

function clearCart(session) {
  session.cart = {};
}

// ---- Orders ----

function createOrder({ customerId, lines, total, shipping, payment }) {
  const order = {
    id: nextOrderId++,
    customerId,
    lines: lines.map((l) => ({
      productId: l.product.id,
      productName: l.product.name,
      quantity: l.quantity,
      unitPrice: l.unitPrice,
      subtotal: l.subtotal,
    })),
    total,
    shipping,
    // Nunca persistir número de tarjeta completo ni CVV, ni en un sitio dummy.
    payment: {
      cardHolder: payment.cardHolder,
      last4: (payment.cardNumber || '').replace(/\s/g, '').slice(-4),
      expiry: `${payment.month}/${payment.year}`,
    },
    createdAt: new Date(),
  };
  orders.push(order);
  return order;
}

function findOrder(id) {
  return orders.find((o) => o.id === Number(id)) || null;
}

function allCustomers() {
  return customers;
}

function allOrders() {
  return orders;
}

module.exports = {
  resetAll,
  findCustomerByEmail,
  createCustomer,
  authenticate,
  getCart,
  cartLines,
  cartCount,
  cartTotal,
  addToCart,
  removeFromCart,
  clearCart,
  createOrder,
  findOrder,
  allCustomers,
  allOrders,
};
