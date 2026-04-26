import { Router } from 'express';
import { createContact } from '../controllers/contactController.js';
import { createApplication } from '../controllers/applyController.js';
import { createBlogPost } from '../controllers/blogController.js';
import { upload } from '../middleware/upload.js';

const router = Router();

router.post('/contact', createContact);
router.post('/apply', upload.single('resume'), createApplication);
router.post('/blog', createBlogPost);

export default router;
