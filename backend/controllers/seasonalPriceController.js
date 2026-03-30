const asyncHandler = require('express-async-handler');
const seasonalPriceService = require('../services/seasonalPriceService');

const createSeasonalPrice = asyncHandler(async (req, res) => {
  const created = await seasonalPriceService.createSeasonalPrice(req.body);
  res.status(201).json(created);
});

const getSeasonalPrices = asyncHandler(async (req, res) => {
  const result = await seasonalPriceService.listSeasonalPrices(req.query);
  res.json({ seasonalPrices: result.data, paging: result.paging });
});

const getSeasonalPriceById = asyncHandler(async (req, res) => {
  const sp = await seasonalPriceService.getSeasonalPriceById(req.params.id);
  if (sp) {
    res.json(sp);
  } else {
    res.status(404);
    throw new Error('Seasonal price not found');
  }
});

const updateSeasonalPrice = asyncHandler(async (req, res) => {
  const updated = await seasonalPriceService.updateSeasonalPrice(req.params.id, req.body);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404);
    throw new Error('Seasonal price not found');
  }
});

const deleteSeasonalPrice = asyncHandler(async (req, res) => {
  const success = await seasonalPriceService.deleteSeasonalPrice(req.params.id);
  if (success) {
    res.json({ message: 'Seasonal price deleted' });
  } else {
    res.status(404);
    throw new Error('Seasonal price not found');
  }
});

module.exports = { createSeasonalPrice, getSeasonalPrices, getSeasonalPriceById, updateSeasonalPrice, deleteSeasonalPrice };