require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const items = [
  ['Headphones', 1499, 'Electronics'], ['Smart Watch', 2499, 'Electronics'],
  ['Backpack', 999, 'Bags'], ['Running Shoes', 1999, 'Footwear'],
  ['Water Bottle', 399, 'Home'], ['Desk Lamp', 799, 'Home']
].map(([name, price, category], i) => ({
  name, price, category, stock: 10,
    description: `${name}: a good quality product.`,
      image: `images/${name.toLowerCase().replace(/ /g, '-')}.jpeg`
}));

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany();
  await Product.insertMany(items);
    console.log('Products added successfully');
  await mongoose.disconnect();
})();