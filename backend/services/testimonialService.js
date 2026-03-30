const Testimonial = require('../models/Testimonial');
const { getPagination, generatePagingResult } = require('../utils/paginate');

const createTestimonial = async (data) => {
  const t = new Testimonial(data);
  return await t.save();
};

const listTestimonials = async (query = {}) => {
  const { page = 1, limit = 10 } = query;
  const { skip, limit: pageSize, page: pageNumber } = getPagination(page, limit);
  const total = await Testimonial.countDocuments();
  const items = await Testimonial.find().skip(skip).limit(pageSize).populate('user booking');
  return { data: items, paging: generatePagingResult(total, pageSize, pageNumber) };
};

const getTestimonialById = async (id) => await Testimonial.findById(id).populate('user booking');

const updateTestimonial = async (id, updates) => {
  const t = await Testimonial.findById(id);
  if (!t) return null;
  Object.assign(t, updates);
  return await t.save();
};

const deleteTestimonial = async (id) => {
  const t = await Testimonial.findById(id);
  if (!t) return false;
  await t.remove();
  return true;
};

module.exports = { createTestimonial, listTestimonials, getTestimonialById, updateTestimonial, deleteTestimonial };