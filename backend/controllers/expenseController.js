const asyncHandler = require('express-async-handler');
const expenseService = require('../services/expenseService');

const createExpense = asyncHandler(async (req, res) => {
  const payload = { ...req.body, createdBy: req.user._id };
  const created = await expenseService.createExpense(payload);
  res.status(201).json(created);
});

const getExpenses = asyncHandler(async (req, res) => {
  const result = await expenseService.listExpenses(req.query);
  res.json({ expenses: result.data, paging: result.paging });
});

const getExpenseById = asyncHandler(async (req, res) => {
  const expense = await expenseService.getExpenseById(req.params.id);
  if (expense) {
    res.json(expense);
  } else {
    res.status(404);
    throw new Error('Expense not found');
  }
});

const updateExpense = asyncHandler(async (req, res) => {
  const updated = await expenseService.updateExpense(req.params.id, req.body);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404);
    throw new Error('Expense not found');
  }
});

const deleteExpense = asyncHandler(async (req, res) => {
  const success = await expenseService.deleteExpense(req.params.id);
  if (success) {
    res.json({ message: 'Expense deleted' });
  } else {
    res.status(404);
    throw new Error('Expense not found');
  }
});

module.exports = { createExpense, getExpenses, getExpenseById, updateExpense, deleteExpense };