//  MENU ROUTES
// Read-only on purpose. There is no POST route: it would let anyone on the internet add items to your live menu. 

const express = require('express')
const router = express.Router()
const MenuItem = require('../models/MenuItem')
const sendError = require('../utils/sendError')

// GET /api/menu — return every menu item in the database
router.get('/', async (req, res) => {
  try {
    const items = await MenuItem.find()
    res.json(items)
  } catch (error) {
    sendError(res, error, 'loading the menu')
  }
})

module.exports = router