const asyncHandler = require('express-async-handler');
const documentTypeService = require('../services/documentTypeService');

const createDocumentType = asyncHandler(async (req, res) => {
  const created = await documentTypeService.createDocumentType(req.body);
  res.status(201).json(created);
});

const getDocumentTypes = asyncHandler(async (req, res) => {
  const result = await documentTypeService.listDocumentTypes(req.query);
  res.json({ documentTypes: result.data, paging: result.paging });
});

const getDocumentTypeById = asyncHandler(async (req, res) => {
  const type = await documentTypeService.getDocumentTypeById(req.params.id);
  if (type) {
    res.json(type);
  } else {
    res.status(404);
    throw new Error('Document type not found');
  }
});

const updateDocumentType = asyncHandler(async (req, res) => {
  const updated = await documentTypeService.updateDocumentType(req.params.id, req.body);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404);
    throw new Error('Document type not found');
  }
});

const deleteDocumentType = asyncHandler(async (req, res) => {
  const success = await documentTypeService.deleteDocumentType(req.params.id);
  if (success) {
    res.json({ message: 'Document type deleted' });
  } else {
    res.status(404);
    throw new Error('Document type not found');
  }
});

module.exports = { createDocumentType, getDocumentTypes, getDocumentTypeById, updateDocumentType, deleteDocumentType };