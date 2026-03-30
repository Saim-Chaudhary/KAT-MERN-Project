const asyncHandler = require('express-async-handler');
const customRequestService = require('../services/customRequestService');

const createCustomRequest = asyncHandler(async (req, res) => {
  const payload = { ...req.body, user: req.user._id };
  const created = await customRequestService.createCustomRequest(payload);
  res.status(201).json(created);
});

const getCustomRequests = asyncHandler(async (req, res) => {
  const result = await customRequestService.listCustomRequests(req.query);
  res.json({ customRequests: result.data, paging: result.paging });
});

const getCustomRequestById = asyncHandler(async (req, res) => {
  const item = await customRequestService.getCustomRequestById(req.params.id);
  if (item) {
    res.json(item);
  } else {
    res.status(404);
    throw new Error('Custom request not found');
  }
});

const updateCustomRequest = asyncHandler(async (req, res) => {
  const updated = await customRequestService.updateCustomRequest(req.params.id, req.body);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404);
    throw new Error('Custom request not found');
  }
});

const deleteCustomRequest = asyncHandler(async (req, res) => {
  const success = await customRequestService.deleteCustomRequest(req.params.id);
  if (success) {
    res.json({ message: 'Custom request deleted' });
  } else {
    res.status(404);
    throw new Error('Custom request not found');
  }
});

module.exports = { createCustomRequest, getCustomRequests, getCustomRequestById, updateCustomRequest, deleteCustomRequest };