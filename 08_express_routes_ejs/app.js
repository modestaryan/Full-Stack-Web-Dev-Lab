const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));

const messages = [];

// 1. GET home
app.get('/', (req, res) => res.render('home', { title: 'Home' }));

// 2. GET about
app.get('/about', (req, res) => res.render('about', { title: 'About', team: ['Asha', 'Ravi', 'Mohit'] }));

// 3. GET contact form
app.get('/contact', (req, res) => res.render('contact', { title: 'Contact' }));

// 4. POST contact form
app.post('/contact', (req, res) => {
  messages.push({ name: req.body.name, text: req.body.message });
  res.redirect('/messages');
});

// 5. GET all messages
app.get('/messages', (req, res) => res.render('messages', { title: 'Messages', messages }));

// 6. GET route with URL parameter
app.get('/greet/:name', (req, res) => res.render('greet', { title: 'Greeting', name: req.params.name }));

// 7. POST greet form
app.post('/greet', (req, res) => res.redirect('/greet/' + encodeURIComponent(req.body.name)));

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
