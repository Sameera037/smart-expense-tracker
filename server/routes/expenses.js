const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const auth = require('../middleware/auth');

// Create expense
router.post('/', auth, async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;
    const exp = await Expense.create({ user: req.userId, title, amount, category, date });
    res.json(exp);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Get expenses for user
router.get('/', auth, async (req, res) => {
  try {
    const exps = await Expense.find({ user: req.userId }).sort({ date: -1 });
    res.json(exps);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const exp = await Expense.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!exp) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
