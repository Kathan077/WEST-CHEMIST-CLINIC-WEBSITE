const crypto = require('crypto');
const Complaint = require('../models/Complaint');
const emailService = require('../services/emailService');

const ALLOWED_BRANCHES = [
  'West Chemist — Northampton Pharmacy (4 Kingsley Park Terrace, NN2 7HG)'
];

/**
 * Generate a collision-resistant reference number e.g. CMP-2026-8A3F21
 */
const generateReferenceNumber = () => {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `CMP-${year}-${suffix}`;
};

/**
 * @desc    Submit complaint, feedback, or compliment securely
 * @route   POST /api/complaints
 * @access  Public (rate-limited)
 */
const submitComplaint = async (req, res) => {
  try {
    const {
      fullName,
      contactEmail,
      telephone,
      branch,
      feedbackType,
      service,
      incidentDate,
      details,
      desiredOutcome,
      privacyAcknowledged
    } = req.body;

    if (!fullName || !fullName.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Full name is required.'
      });
    }

    if (!details || !details.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please provide details of your complaint or feedback.'
      });
    }

    if (privacyAcknowledged !== true) {
      return res.status(400).json({
        success: false,
        message: 'Please acknowledge the Privacy Policy before submitting.'
      });
    }

    const safeBranch = ALLOWED_BRANCHES.includes(branch) ? branch : ALLOWED_BRANCHES[0];
    const referenceNumber = generateReferenceNumber();

    const record = await Complaint.create({
      referenceNumber,
      fullName: fullName.trim(),
      contactEmail: contactEmail ? contactEmail.trim() : '',
      telephone: telephone ? telephone.trim() : '',
      branch: safeBranch,
      feedbackType: ['complaint', 'general_feedback', 'compliment'].includes(feedbackType) ? feedbackType : 'complaint',
      service: ['NHS', 'private_clinic', 'prescription', 'other'].includes(service) ? service : 'other',
      incidentDate: incidentDate ? incidentDate.trim() : '',
      details: details.trim(),
      desiredOutcome: desiredOutcome ? desiredOutcome.trim() : '',
      privacyAcknowledged: true,
      privacyAcknowledgedAt: new Date()
    });

    // Notify pharmacy mailbox & send neutral acknowledgement without exposing sensitive health details
    emailService.sendComplaintReceipt(record).catch(err => {
      console.error(`⚠️ Failed to send complaint receipt email: ${err.message}`);
    });

    res.status(201).json({
      success: true,
      message: 'Your submission has been received confidentially.',
      data: {
        referenceNumber: record.referenceNumber,
        createdAt: record.createdAt
      }
    });
  } catch (error) {
    console.error(`❌ Error in submitComplaint: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Unable to submit feedback right now. Please telephone the pharmacy on (01604) 713297.'
    });
  }
};

/**
 * @desc    List all complaints/feedback (Authorised admin staff only)
 * @route   GET /api/complaints
 * @access  Private/Admin
 */
const getAllComplaints = async (req, res) => {
  try {
    const records = await Complaint.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: records.length,
      data: records
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error retrieving complaints'
    });
  }
};

/**
 * @desc    Update complaint status & internal notes
 * @route   PUT /api/complaints/:id
 * @access  Private/Admin
 */
const updateComplaintStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    const record = await Complaint.findById(req.params.id);
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Complaint record not found'
      });
    }

    if (status && ['received', 'acknowledged', 'investigating', 'resolved'].includes(status)) {
      record.status = status;
    }
    if (typeof adminNotes !== 'undefined') {
      record.adminNotes = String(adminNotes).trim();
    }

    await record.save();

    res.status(200).json({
      success: true,
      message: 'Complaint record updated successfully',
      data: record
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error updating complaint'
    });
  }
};

module.exports = {
  submitComplaint,
  getAllComplaints,
  updateComplaintStatus
};

