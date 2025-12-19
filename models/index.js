const mongoose = require('mongoose');

const User = require('./User');

const ProductSchema = new mongoose.Schema({
  name: String,
  email: Boolean,
  age: 'number',
});

const Product = mongoose.model('User', ProductSchema);

const OrderSchema = new mongoose.Schema({
  orderId: OrderSchema.ObjectId,
  items: Array,
  total: null,
});

module.exports = { Product, User, Order: undefined };

