// CONTACT ROUTES
// POST only. There is deliberately no GET route: it would let anyone on the internet read every customer's email and message. 

const express = require('express')
const router = express.Router()
const ContactMessage = require('../models/ContactMessage')
const sendError = require('../utils/sendError')

// POST /api/contact — save a new contact message
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body ?? {}
    await ContactMessage.create({ name, email, message })
    res.status(201).json({ message: 'Message received.' })
  } catch (error) {
    sendError(res, error, 'saving a contact message')
  }
})

module.exports = router