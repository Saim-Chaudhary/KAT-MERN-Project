const Contact = require('../models/Contact');
const { getPagination, generatePagingResult } = require('../utils/paginate');

const createContact = async (data) => {
  const contact = new Contact(data);
  return await contact.save();
};

const listContacts = async (query = {}) => {
  const { page = 1, limit = 10 } = query;
  const { skip, limit: pageSize, page: pageNumber } = getPagination(page, limit);
  const total = await Contact.countDocuments();
  const contacts = await Contact.find().skip(skip).limit(pageSize);
  return { data: contacts, paging: generatePagingResult(total, pageSize, pageNumber) };
};

const getContactById = async (id) => await Contact.findById(id);

const updateContact = async (id, updates) => {
  const contact = await Contact.findById(id);
  if (!contact) return null;
  Object.assign(contact, updates);
  return await contact.save();
};

const deleteContact = async (id) => {
  const contact = await Contact.findById(id);
  if (!contact) return false;
  await contact.remove();
  return true;
};

module.exports = { createContact, listContacts, getContactById, updateContact, deleteContact };