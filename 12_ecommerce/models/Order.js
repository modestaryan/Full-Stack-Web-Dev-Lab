const mongoose = require('mongoose');
module.exports = mongoose.model('Order', new mongoose.Schema({
  items: [{ name: String, price: Number, qty: Number }],
  total: Number,
  customer: String,
  paymentId: String,
  status: { type: String, default: 'Paid' },
  createdAt: { type: Date, default: Date.now }
}));
