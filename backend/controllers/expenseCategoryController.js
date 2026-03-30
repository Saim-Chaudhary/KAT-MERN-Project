const asyncHandler = require('express-async-handler');
const expenseCategoryService = require('../services/expenseCategoryService');

const createExpenseCategory = asyncHandler(async (req, res) => {
  const created = await expenseCategoryService.createExpenseCategory(req.body);
  res.status(201).json(created);
});

const getExpenseCategories = asyncHandler(async (req, res) => {
  const result = await expenseCategoryService.listExpenseCategories(req.query);
  res.json({ expenseCategories: result.data, paging: result.paging });
});

const getExpenseCategoryById = asyncHandler(async (req, res) => {
  const category = await expenseCategoryService.getExpenseCategoryById(req.params.id);
  if (category) {
    res.json(category);
  } else {
    res.status(404);
    throw new Error('Expense category not found');
  }
});

const updateExpenseCategory = asyncHandler(async (req, res) => {
  const updated = await expenseCategoryService.updateExpenseCategory(req.params.id, req.body);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404);
    throw new Error('Expense category not found');
  }
});

const deleteExpenseCategory = asyncHandler(async (req, res) => {
  const success = await expenseCategoryService.deleteExpenseCategory(req.params.id);
  if (success) {
    res.json({ message: 'Expense category deleted' });
  } else {
    res.status(404);
    throw new Error('Expense category not found');
  }
});

module.exports = { createExpenseCategory, getExpenseCategories, getExpenseCategoryById, updateExpenseCategory, deleteExpenseCategory };