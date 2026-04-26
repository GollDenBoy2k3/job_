import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';
import {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
  getMyJobs,
  createCompany,
  getCompany,
  updateCompany,
} from '../controllers/jobController.js';

const router = express.Router();
router.route('/').get(getJobs).post(protect, authorize('recruiter', 'admin'), createJob);
router.route('/my').get(protect, authorize('recruiter', 'admin'), getMyJobs);
router.route('/company').get(protect, authorize('recruiter', 'admin'), getCompany).post(protect, authorize('recruiter', 'admin'), createCompany).put(protect, authorize('recruiter', 'admin'), updateCompany);
router.route('/:id').get(getJobById).put(protect, authorize('recruiter', 'admin'), updateJob).delete(protect, authorize('recruiter', 'admin'), deleteJob);

export default router;
