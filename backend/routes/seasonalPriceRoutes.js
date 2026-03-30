const express = require('express');
const router = express.Router();
const {
  createSeasonalPrice,
  getSeasonalPrices,
  getSeasonalPriceById,
  updateSeasonalPrice,
  deleteSeasonalPrice,
} = require('../controllers/seasonalPriceController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getSeasonalPrices).post(protect, admin, createSeasonalPrice);
router
  .route('/:id')
  .get(getSeasonalPriceById)
  .put(protect, admin, updateSeasonalPrice)
  .delete(protect, admin, deleteSeasonalPrice);

module.exports = router;