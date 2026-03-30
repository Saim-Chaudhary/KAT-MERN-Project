const express = require('express');
const router = express.Router();
const {
  createExpenseCategory,
  getExpenseCategories,
  getExpenseCategoryById,
  updateExpenseCategory,
  deleteExpenseCategory,
} = require('../controllers/expenseCategoryController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, admin, getExpenseCategories).post(protect, admin, createExpenseCategory);
router
  .route('/:id')
  .get(protect, admin, getExpenseCategoryById)
  .put(protect, admin, updateExpenseCategory)
  .delete(protect, admin, deleteExpenseCategory);

module.exports = router;