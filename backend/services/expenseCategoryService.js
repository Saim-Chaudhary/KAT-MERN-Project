const ExpenseCategory = require('../models/ExpenseCategory');
const { getPagination, generatePagingResult } = require('../utils/paginate');

const createExpenseCategory = async (data) => {
  const category = new ExpenseCategory(data);
  return await category.save();
};

const listExpenseCategories = async (query = {}) => {
  const { page = 1, limit = 10 } = query;
  const { skip, limit: pageSize, page: pageNumber } = getPagination(page, limit);
  const total = await ExpenseCategory.countDocuments();
  const items = await ExpenseCategory.find().skip(skip).limit(pageSize);
  return { data: items, paging: generatePagingResult(total, pageSize, pageNumber) };
};

const getExpenseCategoryById = async (id) => await ExpenseCategory.findById(id);

const updateExpenseCategory = async (id, updates) => {
  const category = await ExpenseCategory.findById(id);
  if (!category) return null;
  Object.assign(category, updates);
  return await category.save();
};

const deleteExpenseCategory = async (id) => {
  const category = await ExpenseCategory.findById(id);
  if (!category) return false;
  await category.remove();
  return true;
};

module.exports = { createExpenseCategory, listExpenseCategories, getExpenseCategoryById, updateExpenseCategory, deleteExpenseCategory };