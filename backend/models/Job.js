const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    location: { type: String, default: 'Remote' },
    salary: { type: String, default: '' },
    description: {
      type: String,
      required: [true, 'Job description is required'],
      maxlength: [3000, 'Description too long'],
    },
    applyLink: {
      type: String,
      required: [true, 'Apply link is required'],
    },
    deadline: { type: Date },
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'],
      default: 'Full-time',
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);