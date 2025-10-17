// routes/budget.js
const express = require('express');
const router = express.Router();
const BudgetItem = require('../models/BudgetItem');

// sanity check
router.get('/_test', (_req, res) => res.json([{ title: 'OK', value: 1, color: '#00FF00' }]));

// GET /api/budget -> fetch all
router.get('/', async (_req, res) => {
  try {
    const items = await BudgetItem.find().sort({ createdAt: 1 }).lean();
    res.json(items);
  } catch (e) {
    console.error('GET /api/budget error:', e);
    res.status(500).json({ error: 'Failed to fetch budget items' });
  }
});

// POST /api/budget -> add one (test with Postman)
router.post('/', async (req, res) => {
  try {
    const { title, value, color } = req.body;
    const doc = await BudgetItem.create({ title, value, color });
    res.status(201).json(doc);
  } catch (e) {
    if (e.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation failed',
        details: Object.fromEntries(Object.entries(e.errors).map(([k, v]) => [k, v.message]))
      });
    }
    console.error('POST /api/budget error:', e);
    res.status(500).json({ error: 'Failed to add budget item' });
  }
});

module.exports = router;   // ← important
