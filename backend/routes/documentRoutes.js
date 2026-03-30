const express = require('express');
const router = express.Router();
const {
  createDocument,
  getDocuments,
  getDocumentById,
  updateDocument,
  deleteDocument,
} = require('../controllers/documentController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, getDocuments).post(protect, createDocument);
router
  .route('/:id')
  .get(protect, getDocumentById)
  .put(protect, admin, updateDocument)
  .delete(protect, admin, deleteDocument);

module.exports = router;