const CustomRequest = require('../models/CustomRequest');
const { getPagination, generatePagingResult } = require('../utils/paginate');

const createCustomRequest = async (data) => {
  const req = new CustomRequest(data);
  return await req.save();
};

const listCustomRequests = async (query = {}) => {
  const { page = 1, limit = 10 } = query;
  const { skip, limit: pageSize, page: pageNumber } = getPagination(page, limit);
  const total = await CustomRequest.countDocuments();
  const items = await CustomRequest.find().skip(skip).limit(pageSize).populate('user preferredAirline');
  return { data: items, paging: generatePagingResult(total, pageSize, pageNumber) };
};

const getCustomRequestById = async (id) => await CustomRequest.findById(id).populate('user preferredAirline');

const updateCustomRequest = async (id, updates) => {
  const req = await CustomRequest.findById(id);
  if (!req) return null;
  Object.assign(req, updates);
  return await req.save();
};

const deleteCustomRequest = async (id) => {
  const req = await CustomRequest.findById(id);
  if (!req) return false;
  await req.remove();
  return true;
};

module.exports = { createCustomRequest, listCustomRequests, getCustomRequestById, updateCustomRequest, deleteCustomRequest };