const DocumentType = require('../models/DocumentType');
const { getPagination, generatePagingResult } = require('../utils/paginate');

const createDocumentType = async (data) => {
  const type = new DocumentType(data);
  return await type.save();
};

const listDocumentTypes = async (query = {}) => {
  const { page = 1, limit = 10 } = query;
  const { skip, limit: pageSize, page: pageNumber } = getPagination(page, limit);
  const total = await DocumentType.countDocuments();
  const items = await DocumentType.find().skip(skip).limit(pageSize);
  return { data: items, paging: generatePagingResult(total, pageSize, pageNumber) };
};

const getDocumentTypeById = async (id) => await DocumentType.findById(id);

const updateDocumentType = async (id, updates) => {
  const type = await DocumentType.findById(id);
  if (!type) return null;
  Object.assign(type, updates);
  return await type.save();
};

const deleteDocumentType = async (id) => {
  const type = await DocumentType.findById(id);
  if (!type) return false;
  await type.remove();
  return true;
};

module.exports = { createDocumentType, listDocumentTypes, getDocumentTypeById, updateDocumentType, deleteDocumentType };