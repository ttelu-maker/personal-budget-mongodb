// models/BudgetItem.js
const mongoose = require('mongoose');
const hex6 = /^#([A-Fa-f0-9]{6})$/;

const BudgetItemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 1 },
  value: { type: Number, required: true, min: 0 },
  color: { type: String, required: true, match: [hex6, 'color must be like #ED4523'] }
}, { timestamps: true });

module.exports = mongoose.model('BudgetItem', BudgetItemSchema);
