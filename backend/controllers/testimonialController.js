const asyncHandler = require('express-async-handler');
const testimonialService = require('../services/testimonialService');

const createTestimonial = asyncHandler(async (req, res) => {
  const payload = { ...req.body, user: req.user._id };
  const created = await testimonialService.createTestimonial(payload);
  res.status(201).json(created);
});

const getTestimonials = asyncHandler(async (req, res) => {
  const result = await testimonialService.listTestimonials(req.query);
  res.json({ testimonials: result.data, paging: result.paging });
});

const getTestimonialById = asyncHandler(async (req, res) => {
  const t = await testimonialService.getTestimonialById(req.params.id);
  if (t) {
    res.json(t);
  } else {
    res.status(404);
    throw new Error('Testimonial not found');
  }
});

const updateTestimonial = asyncHandler(async (req, res) => {
  const updated = await testimonialService.updateTestimonial(req.params.id, req.body);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404);
    throw new Error('Testimonial not found');
  }
});

const deleteTestimonial = asyncHandler(async (req, res) => {
  const success = await testimonialService.deleteTestimonial(req.params.id);
  if (success) {
    res.json({ message: 'Testimonial deleted' });
  } else {
    res.status(404);
    throw new Error('Testimonial not found');
  }
});

module.exports = { createTestimonial, getTestimonials, getTestimonialById, updateTestimonial, deleteTestimonial };