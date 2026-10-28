const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');

// POST /api/reservations — create a new reservation
router.post('/', async (req, res) => {
  try {
    const newReservation = await Reservation.create(req.body);
    res.status(201).json(newReservation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;