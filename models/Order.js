const mongoose = require('mongoose');

module.exports = mongoose.model('Order', new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{ productId: mongoose.Schema.Types.ObjectId, name: String, price: Number, qty: Number }],
  total: Number,
  address: { type: String, required: true },
  status: { type: String, default: 'Placed' }
}, { timestamps: true }));