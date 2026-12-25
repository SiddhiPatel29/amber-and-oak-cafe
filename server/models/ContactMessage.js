const mongoose = require('mongoose')

const contactMessageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please enter your name.'],
    trim: true,
    minlength: [2, 'Please enter your name.'],
    maxlength: [100, 'That name is too long.']
  },
  email: {
    type: String,
    required: [true, 'Please enter a valid email address.'],
    trim: true,
    lowercase: true,
    maxlength: [254, 'That email address is too long.'],
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address.']
  },
  message: {
    type: String,
    required: [true, 'Message should be at least 10 characters.'],
    trim: true,
    minlength: [10, 'Message should be at least 10 characters.'],
    maxlength: [2000, 'Message is too long (2000 characters at most).']
  }
}, { timestamps: true })

module.exports = mongoose.model('ContactMessage', contactMessageSchema)