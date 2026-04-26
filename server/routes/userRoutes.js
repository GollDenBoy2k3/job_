import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';
import { getCurrentUser, updateProfile, uploadCv } from '../controllers/userController.js';

const router = express.Router();
router.get('/me', protect, getCurrentUser);
router.put('/me', protect, updateProfile);
router.post('/me/cv', protect, upload.single('cv'), uploadCv);

export default router;
