import asyncHandler from 'express-async-handler';
import Job from '../models/Job.js';
import Company from '../models/Company.js';

export const createJob = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ user: req.user._id });
  if (!company) {
    res.status(400);
    throw new Error('Recruiter must create a company profile first');
  }
  const job = await Job.create({
    recruiter: req.user._id,
    company: company._id,
    ...req.body,
  });
  res.status(201).json(job);
});

export const getJobs = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filters = { isOpen: true };
  if (req.query.location) filters.location = req.query.location;
  if (req.query.jobType) filters.jobType = req.query.jobType;
  if (req.query.experienceLevel) filters.experienceLevel = req.query.experienceLevel;
  if (req.query.minSalary || req.query.maxSalary) {
    filters.salary = {};
    if (req.query.minSalary) filters.salary.$gte = Number(req.query.minSalary);
    if (req.query.maxSalary) filters.salary.$lte = Number(req.query.maxSalary);
  }

  let query = Job.find(filters)
    .populate('company', 'name logoUrl location')
    .populate('recruiter', 'name');

  if (req.query.search) {
    query = query.find({ $text: { $search: req.query.search } });
  }

  const total = await Job.countDocuments(query.getFilter());
  const jobs = await query.sort({ createdAt: -1 }).skip(skip).limit(limit);

  res.json({ jobs, page, pages: Math.ceil(total / limit), total });
});

export const getJobById = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id)
    .populate('company', 'name logoUrl location description')
    .populate('recruiter', 'name email');
  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }
  res.json(job);
});

export const updateJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }
  if (job.recruiter.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this job');
  }

  Object.assign(job, req.body);
  const updated = await job.save();
  res.json(updated);
});

export const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }
  if (job.recruiter.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to delete this job');
  }
  await job.remove();
  res.json({ message: 'Job removed' });
});

export const getMyJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find({ recruiter: req.user._id })
    .populate('company', 'name logoUrl location')
    .sort({ createdAt: -1 });
  res.json(jobs);
});

export const createCompany = asyncHandler(async (req, res) => {
  const existing = await Company.findOne({ user: req.user._id });
  if (existing) {
    res.status(400);
    throw new Error('Company profile already exists');
  }

  const company = await Company.create({ user: req.user._id, ...req.body });
  res.status(201).json(company);
});

export const updateCompany = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ user: req.user._id });
  if (!company) {
    res.status(404);
    throw new Error('Company not found');
  }

  Object.assign(company, req.body);
  const updated = await company.save();
  res.json(updated);
});

export const getCompany = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ user: req.user._id });
  if (!company) {
    res.status(404);
    throw new Error('Company not found');
  }
  res.json(company);
});
