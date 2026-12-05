const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');
const Product = require('./models/Product');
const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/productDB')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.get('/', (req, res) => res.redirect('/products'));

// READ all
app.get('/products', async (req, res) => {
  const products = await Product.find();
  res.render('index', { products });
});

// CREATE form + action
app.get('/products/new', (req, res) => res.render('new'));
app.post('/products', async (req, res) => {
  await Product.create(req.body);
  res.redirect('/products');
});

// READ one
app.get('/products/:id', async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).send('Product not found');
  res.render('show', { p });
});

// UPDATE form + action
app.get('/products/:id/edit', async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).send('Product not found');
  res.render('edit', { p });
});
app.put('/products/:id', async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
  res.redirect('/products/' + req.params.id);
});

// DELETE
app.delete('/products/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
});

app.listen(3000, () => console.log('http://localhost:3000'));
