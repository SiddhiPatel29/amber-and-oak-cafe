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

// GET /api/reservations — list all reservations (useful later for an admin view)
router.get('/', async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;