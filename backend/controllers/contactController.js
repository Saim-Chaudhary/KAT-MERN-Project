const asyncHandler = require('express-async-handler');
const contactService = require('../services/contactService');

const createContact = asyncHandler(async (req, res) => {
  const created = await contactService.createContact(req.body);
  res.status(201).json(created);
});

const getContacts = asyncHandler(async (req, res) => {
  const result = await contactService.listContacts(req.query);
  res.json({ contacts: result.data, paging: result.paging });
});

const getContactById = asyncHandler(async (req, res) => {
  const contact = await contactService.getContactById(req.params.id);
  if (contact) {
    res.json(contact);
  } else {
    res.status(404);
    throw new Error('Contact not found');
  }
});

const updateContact = asyncHandler(async (req, res) => {
  const updated = await contactService.updateContact(req.params.id, req.body);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404);
    throw new Error('Contact not found');
  }
});

const deleteContact = asyncHandler(async (req, res) => {
  const success = await contactService.deleteContact(req.params.id);
  if (success) {
    res.json({ message: 'Contact deleted' });
  } else {
    res.status(404);
    throw new Error('Contact not found');
  }
});

module.exports = { createContact, getContacts, getContactById, updateContact, deleteContact };