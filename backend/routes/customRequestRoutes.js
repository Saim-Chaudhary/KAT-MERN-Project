const express = require('express');
const router = express.Router();
const {
  createCustomRequest,
  getCustomRequests,
  getCustomRequestById,
  updateCustomRequest,
  deleteCustomRequest,
} = require('../controllers/customRequestController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, createCustomRequest);
router.get('/', protect, admin, getCustomRequests);
router.get('/:id', protect, admin, getCustomRequestById);
router.put('/:id', protect, admin, updateCustomRequest);
router.delete('/:id', protect, admin, deleteCustomRequest);

module.exports = router;