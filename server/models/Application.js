const mongoose = require('mongoose');

const isHttpUrl = (value) => {
  if (!value) return true;

  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

const applicationSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    company: { type: String, required: [true, 'Company is required'], trim: true },
    position: { type: String, required: [true, 'Position is required'], trim: true },
    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied',
    },
    location: { type: String, trim: true },
    appliedDate: { type: Date, default: Date.now },
    followUpDate: { type: Date, default: null },
    jobUrl: {
      type: String,
      trim: true,
      default: null,
      validate: {
        validator: isHttpUrl,
        message: 'Job URL must use http or https',
      },
    },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
