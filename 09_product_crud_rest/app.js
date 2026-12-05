const express = require('express');
const methodOverride = require('method-override');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

let nextId = 3;
let products = [
  { id: 1, name: 'Laptop', price: 55000, description: '14 inch, 16GB RAM' },
  { id: 2, name: 'Headphones', price: 2500, description: 'Wireless noise cancelling' }
];
const find = id => products.find(p => p.id === Number(id));

app.get('/', (req, res) => res.redirect('/products'));
app.get('/products', (req, res) => res.render('index', { products }));
app.get('/products/new', (req, res) => res.render('new'));
app.post('/products', (req, res) => {
  const { name, price, description } = req.body;
  products.push({ id: nextId++, name, price: Number(price), description });
  res.redirect('/products');
});
app.get('/products/:id', (req, res) => {
  const p = find(req.params.id);
  if (!p) return res.status(404).send('Product not found');
  res.render('show', { p });
});
app.get('/products/:id/edit', (req, res) => {
  const p = find(req.params.id);
  if (!p) return res.status(404).send('Product not found');
  res.render('edit', { p });
});
app.put('/products/:id', (req, res) => {
  const p = find(req.params.id);
  if (!p) return res.status(404).send('Product not found');
  p.name = req.body.name;
  p.price = Number(req.body.price);
  p.description = req.body.description;
  res.redirect('/products/' + p.id);
});
app.delete('/products/:id', (req, res) => {
  products = products.filter(p => p.id !== Number(req.params.id));
  res.redirect('/products');
});

app.listen(3000, () => console.log('http://localhost:3000'));
