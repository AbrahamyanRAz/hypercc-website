import { BlogPost } from '../models/BlogPost.js';

export const createBlogPost = async (req, res) => {
  const { title, excerpt, content } = req.body;

  if (!title || !excerpt || !content) {
    return res.status(400).json({ message: 'Title, excerpt and content are required' });
  }

  const doc = await BlogPost.create({ title, excerpt, content });
  return res.status(201).json(doc);
};
