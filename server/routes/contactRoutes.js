const express = require('express');
const router = express.Router();
const ContactMessage = require('../models/ContactMessage');

// POST /api/contact — save a new contact message
router.post('/', async (req, res) => {
  try {
    const newMessage = await ContactMessage.create(req.body);
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;