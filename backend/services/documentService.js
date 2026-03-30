const Document = require('../models/Document');
const { getPagination, generatePagingResult } = require('../utils/paginate');

const createDocument = async (data) => {
  const doc = new Document(data);
  return await doc.save();
};

const listDocuments = async (query = {}) => {
  const { page = 1, limit = 10 } = query;
  const { skip, limit: pageSize, page: pageNumber } = getPagination(page, limit);
  const total = await Document.countDocuments();
  const items = await Document.find().skip(skip).limit(pageSize).populate('user documentType');
  return { data: items, paging: generatePagingResult(total, pageSize, pageNumber) };
};

const getDocumentById = async (id) => await Document.findById(id).populate('user documentType');

const updateDocument = async (id, updates) => {
  const doc = await Document.findById(id);
  if (!doc) return null;
  Object.assign(doc, updates);
  return await doc.save();
};

const deleteDocument = async (id) => {
  const doc = await Document.findById(id);
  if (!doc) return false;
  await doc.remove();
  return true;
};

module.exports = { createDocument, listDocuments, getDocumentById, updateDocument, deleteDocument };