const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  price:    { type: Number, required: true },
  category: { type: String, required: true, enum: ['coffee', 'cold', 'desserts'] },
  description: { type: String },
  rating:   { type: Number, default: 4.9 },
  image: { type: String, required: true }
});

module.exports = mongoose.model('MenuItem', menuItemSchema);