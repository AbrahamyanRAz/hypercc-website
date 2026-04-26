import { Contact } from '../models/Contact.js';

export const createContact = async (req, res) => {
  const { name, phone, message } = req.body;

  if (!name || !phone || !message) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const doc = await Contact.create({ name, phone, message });
  return res.status(201).json(doc);
};
