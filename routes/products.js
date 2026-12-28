const router = require('express').Router();
const { isValidObjectId } = require('mongoose');
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  res.json(await Product.find());
});

router.get('/:id', async (req, res) => {
  const product = isValidObjectId(req.params.id) && await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

module.exports = router;