const Service = require('../models/Service');
const { getPagination, generatePagingResult } = require('../utils/paginate');

const createService = async (data) => {
  const svc = new Service(data);
  return await svc.save();
};

const listServices = async (query = {}) => {
  const { page = 1, limit = 10 } = query;
  const { skip, limit: pageSize, page: pageNumber } = getPagination(page, limit);
  const total = await Service.countDocuments();
  const items = await Service.find().skip(skip).limit(pageSize);
  return { data: items, paging: generatePagingResult(total, pageSize, pageNumber) };
};

const getServiceById = async (id) => await Service.findById(id);

const updateService = async (id, updates) => {
  const svc = await Service.findById(id);
  if (!svc) return null;
  Object.assign(svc, updates);
  return await svc.save();
};

const deleteService = async (id) => {
  const svc = await Service.findById(id);
  if (!svc) return false;
  await svc.remove();
  return true;
};

module.exports = { createService, listServices, getServiceById, updateService, deleteService };