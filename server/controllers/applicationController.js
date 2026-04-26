import asyncHandler from 'express-async-handler';
import Application from '../models/Application.js';
import Job from '../models/Job.js';

export const applyJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.jobId);
  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }

  const existing = await Application.findOne({ user: req.user._id, job: req.params.jobId });
  if (existing) {
    res.status(400);
    throw new Error('You have already applied to this job');
  }

  const application = await Application.create({
    user: req.user._id,
    job: req.params.jobId,
    resumeUrl: req.body.resumeUrl,
    coverLetter: req.body.coverLetter,
  });

  job.applicantsCount += 1;
  await job.save();

  res.status(201).json(application);
});

export const getApplications = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.user.role === 'candidate') {
    filter.user = req.user._id;
  }
  if (req.user.role === 'recruiter') {
    const jobs = await Job.find({ recruiter: req.user._id }).select('_id');
    filter.job = jobs.map((job) => job._id);
  }
  const applications = await Application.find(filter)
    .populate('user', 'name email profile')
    .populate('job', 'title location salary company');
  res.json(applications);
});

export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id).populate('job');
  if (!application) {
    res.status(404);
    throw new Error('Application not found');
  }
  if (application.job.recruiter.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this application');
  }
  application.status = req.body.status || application.status;
  const updated = await application.save();
  res.json(updated);
});
