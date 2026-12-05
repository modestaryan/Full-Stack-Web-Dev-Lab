const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

let nextId = 4;
const products = [
  { id: 1, name: 'Smartphone', price: 18000, rating: 4.4 },
  { id: 2, name: 'Backpack', price: 1200, rating: 4.1 },
  { id: 3, name: 'Smart Watch', price: 3500, rating: 4.0 }
];

app.get('/api/products', (req, res) => res.json(products));

app.post('/api/products', (req, res) => {
  const { name, price, rating } = req.body;
  if (!name || isNaN(price) || isNaN(rating)) return res.status(400).json({ error: 'Invalid data' });
  const product = { id: nextId++, name, price: Number(price), rating: Number(rating) };
  products.push(product);
  res.status(201).json(product);
});

app.listen(3000, () => console.log('http://localhost:3000'));
