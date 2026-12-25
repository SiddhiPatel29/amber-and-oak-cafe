// RESERVATION MODEL
// Every rule below is enforced on the SERVER, so it holds even if someone skips the website and sends requests directly.

const mongoose = require('mongoose')

const GUEST_OPTIONS = ['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5+ Guests']
const DAY = 24 * 60 * 60 * 1000
const dayString = (ms) => new Date(ms).toISOString().slice(0, 10) // YYYY-MM-DD

// A real calendar date, today or later, and not more than a year ahead.
// "Today" allows one day of slack because visitors live in other time zones.
function checkDate(value) {
  const looksRight = /^\d{4}-\d{2}-\d{2}$/.test(value)
  const isReal = looksRight && dayString(Date.parse(`${value}T00:00:00Z`)) === value // rejects 2026-02-31
  if (!isReal) throw new Error('Please choose a valid date.')
  if (value < dayString(Date.now() - DAY)) throw new Error('Please choose today or a later date.')
  if (value > dayString(Date.now() + 366 * DAY)) throw new Error('Reservations can only be made up to a year ahead.')
  return true
}

const reservationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please enter your full name.'],
    trim: true,
    minlength: [2, 'Please enter your full name.'],
    maxlength: [100, 'That name is too long.']
  },
  phone: {
    type: String,
    required: [true, 'Please enter a phone number.'],
    trim: true,
    match: [/^[\d\s+()-]{7,20}$/, 'Please enter a valid phone number.']
  },
  date: {
    type: String,
    required: [true, 'Please choose a date.'],
    validate: checkDate
  },
  time: {
    type: String,
    required: [true, 'Please choose a time.'],
    match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Please choose a valid time.']
  },
  guests: {
    type: String,
    required: [true, 'Please select the number of guests.'],
    enum: { values: GUEST_OPTIONS, message: 'Please select the number of guests.' }
  }
}, { timestamps: true })

module.exports = mongoose.model('Reservation', reservationSchema)