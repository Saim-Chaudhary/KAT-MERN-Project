const SeasonalPrice = require('../models/SeasonalPrice');
const { getPagination, generatePagingResult } = require('../utils/paginate');

const createSeasonalPrice = async (data) => {
  const sp = new SeasonalPrice(data);
  return await sp.save();
};

const listSeasonalPrices = async (query = {}) => {
  const { page = 1, limit = 10 } = query;
  const { skip, limit: pageSize, page: pageNumber } = getPagination(page, limit);
  const total = await SeasonalPrice.countDocuments();
  const items = await SeasonalPrice.find().skip(skip).limit(pageSize).populate('package');
  return { data: items, paging: generatePagingResult(total, pageSize, pageNumber) };
};

const getSeasonalPriceById = async (id) => await SeasonalPrice.findById(id).populate('package');

const updateSeasonalPrice = async (id, updates) => {
  const sp = await SeasonalPrice.findById(id);
  if (!sp) return null;
  Object.assign(sp, updates);
  return await sp.save();
};

const deleteSeasonalPrice = async (id) => {
  const sp = await SeasonalPrice.findById(id);
  if (!sp) return false;
  await sp.remove();
  return true;
};

module.exports = { createSeasonalPrice, listSeasonalPrices, getSeasonalPriceById, updateSeasonalPrice, deleteSeasonalPrice };