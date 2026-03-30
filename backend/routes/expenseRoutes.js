const express = require('express');
const router = express.Router();
const {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
} = require('../controllers/expenseController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, admin, getExpenses).post(protect, admin, createExpense);
router
  .route('/:id')
  .get(protect, admin, getExpenseById)
  .put(protect, admin, updateExpense)
  .delete(protect, admin, deleteExpense);

module.exports = router;