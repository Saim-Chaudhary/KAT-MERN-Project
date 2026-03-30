const asyncHandler = require('express-async-handler');
const documentService = require('../services/documentService');

const createDocument = asyncHandler(async (req, res) => {
  const payload = { ...req.body, user: req.user._id };
  const created = await documentService.createDocument(payload);
  res.status(201).json(created);
});

const getDocuments = asyncHandler(async (req, res) => {
  const result = await documentService.listDocuments(req.query);
  res.json({ documents: result.data, paging: result.paging });
});

const getDocumentById = asyncHandler(async (req, res) => {
  const doc = await documentService.getDocumentById(req.params.id);
  if (doc) {
    res.json(doc);
  } else {
    res.status(404);
    throw new Error('Document not found');
  }
});

const updateDocument = asyncHandler(async (req, res) => {
  const updated = await documentService.updateDocument(req.params.id, req.body);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404);
    throw new Error('Document not found');
  }
});

const deleteDocument = asyncHandler(async (req, res) => {
  const success = await documentService.deleteDocument(req.params.id);
  if (success) {
    res.json({ message: 'Document deleted' });
  } else {
    res.status(404);
    throw new Error('Document not found');
  }
});

module.exports = { createDocument, getDocuments, getDocumentById, updateDocument, deleteDocument };