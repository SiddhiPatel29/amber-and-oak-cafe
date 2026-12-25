// RESERVATION ROUTES
// POST only. There is deliberately no GET route: it would let anyone on the internet read every customer's name and phone number. 

const express = require('express')
const router = express.Router()
const Reservation = require('../models/Reservation')
const sendError = require('../utils/sendError')

// POST /api/reservations — create a new reservation
router.post('/', async (req, res) => {
  try {
    // Take ONLY the fields we expect. Anything else the sender adds (createdAt, _id, ...) is ignored instead of being saved.
    const { name, phone, date, time, guests } = req.body ?? {}
    const reservation = await Reservation.create({ name, phone, date, time, guests })
    res.status(201).json({ message: 'Reservation received.', id: reservation._id })
  } catch (error) {
    sendError(res, error, 'saving a reservation')
  }
})

module.exports = router