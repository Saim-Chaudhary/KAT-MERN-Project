const Passenger = require('../models/Passenger');
const { getPagination, generatePagingResult } = require('../utils/paginate');

const createPassenger = async (data) => {
  const passenger = new Passenger(data);
  return await passenger.save();
};

const listPassengers = async (query = {}) => {
  const { page = 1, limit = 10 } = query;
  const { skip, limit: pageSize, page: pageNumber } = getPagination(page, limit);
  const total = await Passenger.countDocuments();
  const items = await Passenger.find().skip(skip).limit(pageSize).populate('booking');
  return { data: items, paging: generatePagingResult(total, pageSize, pageNumber) };
};

const getPassengerById = async (id) => await Passenger.findById(id).populate('booking');

const updatePassenger = async (id, updates) => {
  const passenger = await Passenger.findById(id);
  if (!passenger) return null;
  Object.assign(passenger, updates);
  return await passenger.save();
};

const deletePassenger = async (id) => {
  const passenger = await Passenger.findById(id);
  if (!passenger) return false;
  await passenger.remove();
  return true;
};

module.exports = { createPassenger, listPassengers, getPassengerById, updatePassenger, deletePassenger };