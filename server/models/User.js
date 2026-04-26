import mongoose from 'mongoose';

const profileSchema = mongoose.Schema({
  phone: { type: String },
  location: { type: String },
  experience: { type: String },
  skills: { type: [String], default: [] },
  bio: { type: String },
  cvUrl: { type: String },
});

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ['candidate', 'recruiter', 'admin'],
      default: 'candidate',
    },
    profile: profileSchema,
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
export default User;
