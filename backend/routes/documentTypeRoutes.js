const express = require('express');
const router = express.Router();
const {
  createDocumentType,
  getDocumentTypes,
  getDocumentTypeById,
  updateDocumentType,
  deleteDocumentType,
} = require('../controllers/documentTypeController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, getDocumentTypes).post(protect, admin, createDocumentType);
router
  .route('/:id')
  .get(protect, getDocumentTypeById)
  .put(protect, admin, updateDocumentType)
  .delete(protect, admin, deleteDocumentType);

module.exports = router;