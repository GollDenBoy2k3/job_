import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import cloudinary from '../utils/cloudinary.js';

export const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  res.json(user);
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  const { name, profile } = req.body;
  user.name = name ?? user.name;
  user.profile = { ...user.profile, ...profile };
  const updatedUser = await user.save();
  res.json({
    _id: updatedUser._id,
    name: updatedUser.name,
    email: updatedUser.email,
    role: updatedUser.role,
    profile: updatedUser.profile,
  });
});

export const uploadCv = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  if (!req.file) {
    res.status(400);
    throw new Error('CV file is required');
  }

  const fileData = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
  const uploadResult = await cloudinary.uploader.upload(fileData, {
    resource_type: 'auto',
    folder: 'jobsearch/cv',
  });

  user.profile.cvUrl = uploadResult.secure_url;
  await user.save();
  res.json({ cvUrl: user.profile.cvUrl });
});
