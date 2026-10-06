// ==========================================================================
// MENU ROUTES
// Everything about reading and creating menu items lives here, kept
// separate from server.js so that file doesn't turn into a dumping ground
// as we add reservations, contact messages, etc.
// ==========================================================================

const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');

// GET /api/menu — return every menu item in the database
router.get('/', async (req, res) => {
  try {
    const items = await MenuItem.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/menu — create one new menu item
router.post('/', async (req, res) => {
  try {
    const newItem = await MenuItem.create(req.body);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;