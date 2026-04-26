import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { applyJob, getApplications, updateApplicationStatus } from '../controllers/applicationController.js';

const router = express.Router();
router.post('/:jobId/apply', protect, authorize('candidate'), applyJob);
router.get('/', protect, getApplications);
router.put('/:id/status', protect, authorize('recruiter', 'admin'), updateApplicationStatus);

export default router;
