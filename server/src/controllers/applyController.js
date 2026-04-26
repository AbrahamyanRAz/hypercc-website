import { Application } from '../models/Application.js';

export const createApplication = async (req, res) => {
  const { name, phone } = req.body;

  if (!name || !phone || !req.file) {
    return res.status(400).json({ message: 'Name, phone and resume are required' });
  }

  const doc = await Application.create({
    name,
    phone,
    resumePath: req.file.path
  });

  return res.status(201).json(doc);
};
