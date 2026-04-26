import mongoose from 'mongoose';

const companySchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    description: { type: String },
    logoUrl: { type: String },
    website: { type: String },
    location: { type: String },
  },
  { timestamps: true }
);

const Company = mongoose.model('Company', companySchema);
export default Company;
