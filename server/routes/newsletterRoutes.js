// NEWSLETTER ROUTES
// Only POST on purpose — there is no route that lists subscribers, because that would let anyone on the internet download your mailing list.

const express = require('express')
const router = express.Router()
const Subscriber = require('../models/Subscriber')
const sendError = require('../utils/sendError')

// POST /api/newsletter — subscribe an email address
router.post('/', async (req, res) => {
  try {
    const { email } = req.body ?? {}
    const subscriber = await Subscriber.create({ email })
    res.status(201).json({ message: 'Subscribed!', email: subscriber.email })
  } catch (error) {
    // 11000 is MongoDB's error code for "this value already exists in a unique field"
    if (error.code === 11000) {
      return res.status(409).json({ error: 'This email is already subscribed.' })
    }
    sendError(res, error, 'saving a subscriber')
  }
})

module.exports = router