const mongoose = require('mongoose');

const IncomeExpenseSchema = new mongoose.Schema({
  type: { type: String, enum: ['income', 'expense'], required: true },
  description: { type: String, required: true },
  name: { type: String, required: true },
  amount: { type: Number, required: true },
  date: { type: Date, required: true },
  category: { type: String },
//   created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('IncomeExpense', IncomeExpenseSchema);