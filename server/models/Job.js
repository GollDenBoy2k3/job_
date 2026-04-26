import mongoose from 'mongoose';

const jobSchema = mongoose.Schema(
  {
    recruiter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    title: { type: String, required: true, text: true },
    description: { type: String, required: true, text: true },
    location: { type: String, required: true, text: true },
    salary: { type: Number, required: true },
    jobType: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Internship'], default: 'Full-time' },
    experienceLevel: { type: String, enum: ['Junior', 'Mid', 'Senior', 'Lead'], default: 'Junior' },
    requirements: { type: [String], default: [] },
    applicantsCount: { type: Number, default: 0 },
    isOpen: { type: Boolean, default: true },
  },
  { timestamps: true }
);

jobSchema.index({ title: 'text', description: 'text', location: 'text' });

const Job = mongoose.model('Job', jobSchema);
export default Job;
