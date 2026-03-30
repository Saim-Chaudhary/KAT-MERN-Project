const express = require('express');
const router = express.Router();
const {
  createPassenger,
  getPassengers,
  getPassengerById,
  updatePassenger,
  deletePassenger,
} = require('../controllers/passengerController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, admin, getPassengers).post(protect, admin, createPassenger);
router
  .route('/:id')
  .get(protect, admin, getPassengerById)
  .put(protect, admin, updatePassenger)
  .delete(protect, admin, deletePassenger);

module.exports = router;