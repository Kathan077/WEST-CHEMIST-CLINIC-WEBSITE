const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema(
  {
    referenceNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true
    },
    contactEmail: {
      type: String,
      trim: true,
      default: ''
    },
    telephone: {
      type: String,
      trim: true,
      default: ''
    },
    branch: {
      type: String,
      required: true,
      trim: true,
      default: 'West Chemist — Northampton Pharmacy (4 Kingsley Park Terrace, NN2 7HG)'
    },
    feedbackType: {
      type: String,
      enum: ['complaint', 'general_feedback', 'compliment'],
      required: true,
      default: 'complaint'
    },
    service: {
      type: String,
      enum: ['NHS', 'private_clinic', 'prescription', 'other'],
      required: true,
      default: 'other'
    },
    incidentDate: {
      type: String,
      trim: true,
      default: ''
    },
    details: {
      type: String,
      required: [true, 'Feedback details are required'],
      trim: true
    },
    desiredOutcome: {
      type: String,
      trim: true,
      default: ''
    },
    privacyAcknowledged: {
      type: Boolean,
      required: true,
      default: false
    },
    privacyAcknowledgedAt: {
      type: Date
    },
    status: {
      type: String,
      enum: ['received', 'acknowledged', 'investigating', 'resolved'],
      default: 'received'
    },
    adminNotes: {
      type: String,
      trim: true,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Complaint', ComplaintSchema);

