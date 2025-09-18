import express from 'express';
import { createContact } from '../controllers/contactController.js';

const router = express.Router();

// Contact form route
router.post('/', createContact);  // Create new contact form submission

export default router;