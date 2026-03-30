const asyncHandler = require('express-async-handler');
const serviceService = require('../services/serviceService');

const createService = asyncHandler(async (req, res) => {
  const created = await serviceService.createService(req.body);
  res.status(201).json(created);
});

const getServices = asyncHandler(async (req, res) => {
  const result = await serviceService.listServices(req.query);
  res.json({ services: result.data, paging: result.paging });
});

const getServiceById = asyncHandler(async (req, res) => {
  const svc = await serviceService.getServiceById(req.params.id);
  if (svc) {
    res.json(svc);
  } else {
    res.status(404);
    throw new Error('Service not found');
  }
});

const updateService = asyncHandler(async (req, res) => {
  const updated = await serviceService.updateService(req.params.id, req.body);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404);
    throw new Error('Service not found');
  }
});

const deleteService = asyncHandler(async (req, res) => {
  const success = await serviceService.deleteService(req.params.id);
  if (success) {
    res.json({ message: 'Service deleted' });
  } else {
    res.status(404);
    throw new Error('Service not found');
  }
});

module.exports = { createService, getServices, getServiceById, updateService, deleteService };