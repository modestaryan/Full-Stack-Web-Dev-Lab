const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const methodOverride = require('method-override');
const Product = require('./models/Product');
const Order = require('./models/Order');
const app = express();

const ADMIN_PASSWORD = 'seller123'; // change this

mongoose.connect('mongodb://127.0.0.1:27017/shopDB').then(() => console.log('MongoDB connected'));

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(session({ secret: 'shop-secret', resave: false, saveUninitialized: true }));

app.use((req, res, next) => {
  req.session.cart = req.session.cart || [];
  res.locals.cartCount = req.session.cart.reduce((n, i) => n + i.qty, 0);
  res.locals.isAdmin = !!req.session.admin;
  next();
});

const needAdmin = (req, res, next) => req.session.admin ? next() : res.redirect('/admin/login');

/* ---------- Customer side ---------- */
app.get('/', async (req, res) => res.render('shop', { products: await Product.find() }));

app.post('/cart/add/:id', async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.redirect('/');
  const line = req.session.cart.find(i => i.id === p.id);
  if (line) line.qty++;
  else req.session.cart.push({ id: p.id, name: p.name, price: p.price, qty: 1 });
  res.redirect('/cart');
});

app.get('/cart', (req, res) => {
  const total = req.session.cart.reduce((s, i) => s + i.price * i.qty, 0);
  res.render('cart', { cart: req.session.cart, total });
});

app.post('/cart/remove/:id', (req, res) => {
  req.session.cart = req.session.cart.filter(i => i.id !== req.params.id);
  res.redirect('/cart');
});

app.get('/checkout', (req, res) => {
  if (!req.session.cart.length) return res.redirect('/');
  const total = req.session.cart.reduce((s, i) => s + i.price * i.qty, 0);
  res.render('checkout', { total, error: null });
});

// Simulated payment gateway (replace with Razorpay / Stripe in production)
app.post('/pay', async (req, res) => {
  const { name, card } = req.body;
  const total = req.session.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const digits = card.replace(/\s/g, '');
  if (!/^[0-9]{16}$/.test(digits)) return res.render('checkout', { total, error: 'Enter a valid 16 digit card number' });
  const order = await Order.create({
    items: req.session.cart.map(i => ({ name: i.name, price: i.price, qty: i.qty })),
    total, customer: name, paymentId: 'PAY' + Date.now()
  });
  req.session.cart = [];
  req.session.lastOrder = order.id;
  res.redirect('/orders');
});

app.get('/orders', async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.render('orders', { orders, lastOrder: req.session.lastOrder });
});

/* ---------- Seller master panel ---------- */
app.get('/admin/login', (req, res) => res.render('admin-login', { error: null }));
app.post('/admin/login', (req, res) => {
  if (req.body.password === ADMIN_PASSWORD) { req.session.admin = true; return res.redirect('/admin'); }
  res.render('admin-login', { error: 'Wrong password' });
});
app.post('/admin/logout', (req, res) => { req.session.admin = false; res.redirect('/'); });

app.get('/admin', needAdmin, async (req, res) => res.render('admin', { products: await Product.find() }));
app.post('/admin/products', needAdmin, async (req, res) => { await Product.create(req.body); res.redirect('/admin'); });
app.get('/admin/products/:id/edit', needAdmin, async (req, res) => res.render('admin-edit', { p: await Product.findById(req.params.id) }));
app.put('/admin/products/:id', needAdmin, async (req, res) => { await Product.findByIdAndUpdate(req.params.id, req.body); res.redirect('/admin'); });
app.delete('/admin/products/:id', needAdmin, async (req, res) => { await Product.findByIdAndDelete(req.params.id); res.redirect('/admin'); });

app.listen(3000, () => console.log('http://localhost:3000'));
