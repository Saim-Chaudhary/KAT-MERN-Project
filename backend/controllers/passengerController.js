const asyncHandler = require('express-async-handler');
const passengerService = require('../services/passengerService');

const createPassenger = asyncHandler(async (req, res) => {
  const created = await passengerService.createPassenger(req.body);
  res.status(201).json(created);
});

const getPassengers = asyncHandler(async (req, res) => {
  const result = await passengerService.listPassengers(req.query);
  res.json({ passengers: result.data, paging: result.paging });
});

const getPassengerById = asyncHandler(async (req, res) => {
  const passenger = await passengerService.getPassengerById(req.params.id);
  if (passenger) {
    res.json(passenger);
  } else {
    res.status(404);
    throw new Error('Passenger not found');
  }
});

const updatePassenger = asyncHandler(async (req, res) => {
  const updated = await passengerService.updatePassenger(req.params.id, req.body);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404);
    throw new Error('Passenger not found');
  }
});

const deletePassenger = asyncHandler(async (req, res) => {
  const success = await passengerService.deletePassenger(req.params.id);
  if (success) {
    res.json({ message: 'Passenger deleted' });
  } else {
    res.status(404);
    throw new Error('Passenger not found');
  }
});

module.exports = { createPassenger, getPassengers, getPassengerById, updatePassenger, deletePassenger };