const router = require('express').Router();
const { isValidObjectId } = require('mongoose');
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const Product = require('../models/Product');

const restore = items => Promise.all(items.map(i =>
  Product.updateOne({ _id: i.productId }, { $inc: { stock: i.qty } })));

router.post('/', auth, async (req, res) => {
  const { items, address } = req.body || {};
  const valid = Array.isArray(items) && items.length &&
    items.every(i => i && isValidObjectId(i._id) && Number.isInteger(i.qty) && i.qty > 0);
  if (!valid || typeof address !== 'string' || !address.trim())
    return res.status(400).json({ message: 'Cart and address are required' });

  const ordered = [];
  for (const { _id, qty } of items) {
    const p = await Product.findOneAndUpdate(
      { _id, stock: { $gte: qty } }, { $inc: { stock: -qty } });
    if (!p) {
      await restore(ordered);
      return res.status(400).json({ message: 'Some items are out of stock or unavailable' });
    }
    ordered.push({ productId: p._id, name: p.name, price: p.price, qty });
  }

  const total = ordered.reduce((sum, i) => sum + i.price * i.qty, 0);
  res.json(await Order.create({ userId: req.userId, items: ordered, total, address }));
});

router.get('/my', auth, async (req, res) => {
  res.json(await Order.find({ userId: req.userId }).sort({ createdAt: -1 }));
});

module.exports = router;