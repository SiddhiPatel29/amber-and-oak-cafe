const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  date: {
    type: String, // kept simple as "YYYY-MM-DD" text, matching the <input type="date"> value
    required: true
  },
  time: {
    type: String, // "HH:MM" text, matching <input type="time">
    required: true
  },
  guests: {
    type: String,
    required: true
  }
}, {
  timestamps: true // automatically adds createdAt / updatedAt fields
});

module.exports = mongoose.model('Reservation', reservationSchema);