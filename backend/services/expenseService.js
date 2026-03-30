const Expense = require('../models/Expense');
const { getPagination, generatePagingResult } = require('../utils/paginate');

const createExpense = async (data) => {
  const expense = new Expense(data);
  return await expense.save();
};

const listExpenses = async (query = {}) => {
  const { page = 1, limit = 10 } = query;
  const { skip, limit: pageSize, page: pageNumber } = getPagination(page, limit);
  const total = await Expense.countDocuments();
  const items = await Expense.find().skip(skip).limit(pageSize).populate('category relatedBooking createdBy');
  return { data: items, paging: generatePagingResult(total, pageSize, pageNumber) };
};

const getExpenseById = async (id) => await Expense.findById(id).populate('category relatedBooking createdBy');

const updateExpense = async (id, updates) => {
  const expense = await Expense.findById(id);
  if (!expense) return null;
  Object.assign(expense, updates);
  return await expense.save();
};

const deleteExpense = async (id) => {
  const expense = await Expense.findById(id);
  if (!expense) return false;
  await expense.remove();
  return true;
};

module.exports = { createExpense, listExpenses, getExpenseById, updateExpense, deleteExpense };