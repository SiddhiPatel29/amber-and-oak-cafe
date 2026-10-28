 
// SUBSCRIBER MODEL
// One document per newsletter email. `unique: true` makes MongoDB itself
// refuse a second document with the same email, even if two requests arrive at the same instant.

const mongoose = require('mongoose');

const subscriberSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true, // Sam@Example.com and sam@example.com count as the same person
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address.']
  }
}, { timestamps: true });

module.exports = mongoose.model('Subscriber', subscriberSchema);