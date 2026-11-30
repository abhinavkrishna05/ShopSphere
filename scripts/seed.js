require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Order = require('../models/Order');

// Keyword-based demo photos (lock => same photo every time). Replace with your own URLs anytime.
const img = (keywords, lock) => `https://loremflickr.com/480/320/${keywords}?lock=${lock}`;

const seed = async () => {
  await connectDB();

  await Promise.all([
    Order.deleteMany({}),
    Cart.deleteMany({}),
    Product.deleteMany({}),
    Category.deleteMany({}),
    User.deleteMany({}),
  ]);

  // create() so the bcrypt pre-save hook runs
  await User.create({ name: 'Admin User', email: 'admin@example.com', password: 'Admin@123', role: 'admin' });
  const seller = await User.create({ name: 'Seller One', email: 'seller@example.com', password: 'Seller@123', role: 'seller' });
  await User.create({ name: 'Customer One', email: 'customer@example.com', password: 'Customer@123', role: 'customer' });

  const [electronics, fashion, books, home, sports] = await Category.create([
    { name: 'Electronics', description: 'Gadgets and devices' },
    { name: 'Fashion', description: 'Clothing and accessories' },
    { name: 'Books', description: 'Printed and digital books' },
    { name: 'Home & Kitchen', description: 'Everything for your home' },
    { name: 'Sports', description: 'Fitness and outdoor gear' },
  ]);

  const p = (name, description, price, stock, category, keywords, lock) => ({
    name, description, price, stock, category: category._id, seller: seller._id, image: img(keywords, lock),
  });

  await Product.create([
    // Electronics
    p('Wireless Mouse', 'Ergonomic 2.4GHz wireless mouse', 799, 50, electronics, 'computer,mouse', 1),
    p('Mechanical Keyboard', 'RGB mechanical keyboard with blue switches', 3499, 20, electronics, 'keyboard', 2),
    p('Bluetooth Headphones', 'Noise cancelling over-ear headphones', 4999, 8, electronics, 'headphones', 3),
    p('Smart Watch', 'Fitness tracking with heart-rate monitor', 2999, 15, electronics, 'smartwatch', 4),
    p('Portable Speaker', 'Waterproof Bluetooth speaker, 12h battery', 1899, 3, electronics, 'speaker', 5),
    p('Laptop Stand', 'Adjustable aluminium laptop stand', 1299, 40, electronics, 'laptop,desk', 6),
    // Fashion
    p('Cotton T-Shirt', 'Comfortable 100% cotton t-shirt', 499, 100, fashion, 'tshirt', 7),
    p('Denim Jacket', 'Classic blue denim jacket', 2199, 4, fashion, 'denim,jacket', 8),
    p('Running Shoes', 'Lightweight breathable running shoes', 3299, 25, fashion, 'sneakers', 9),
    p('Canvas Backpack', '20L backpack with laptop sleeve', 1499, 30, fashion, 'backpack', 10),
    p('Aviator Sunglasses', 'UV400 polarised sunglasses', 899, 2, fashion, 'sunglasses', 11),
    // Books
    p('Node.js Design Patterns', 'Learn advanced Node.js architecture', 999, 30, books, 'books,library', 12),
    p('MongoDB in Action', 'Practical guide to MongoDB and aggregation', 899, 3, books, 'book,study', 13),
    p('Clean Code', 'A handbook of agile software craftsmanship', 749, 18, books, 'bookshelf', 14),
    p('JavaScript: The Good Parts', 'Concise guide to the best of JavaScript', 549, 22, books, 'book,reading', 15),
    // Home & Kitchen
    p('Ceramic Coffee Mug', 'Set of 2 handmade 350ml mugs', 399, 60, home, 'coffee,mug', 16),
    p('Desk Lamp', 'LED lamp with 3 brightness levels', 999, 12, home, 'desk,lamp', 17),
    p('Non-stick Pan', '24cm induction-friendly frying pan', 1199, 4, home, 'frying,pan', 18),
    p('Blender', '600W blender for smoothies and shakes', 2499, 9, home, 'blender', 19),
    // Sports
    p('Yoga Mat', 'Non-slip 6mm exercise mat', 699, 45, sports, 'yoga,mat', 20),
    p('Cricket Bat', 'English willow bat, size 6', 2799, 7, sports, 'cricket,bat', 21),
    p('Football', 'Size 5 training football', 899, 35, sports, 'football,soccer', 22),
    p('Dumbbell Set', 'Adjustable 2x5kg dumbbells', 1999, 3, sports, 'dumbbell', 23),
  ]);

  console.log('\nSeed completed successfully\n');
  console.log('Admin    -> admin@example.com    / Admin@123');
  console.log('Seller   -> seller@example.com   / Seller@123');
  console.log('Customer -> customer@example.com / Customer@123\n');

  await mongoose.connection.close();
  process.exit(0);
};

seed().catch(async (err) => {
  console.error('Seed failed:', err);
  await mongoose.connection.close();
  process.exit(1);
});
