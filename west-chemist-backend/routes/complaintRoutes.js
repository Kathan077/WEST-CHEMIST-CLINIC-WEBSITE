const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const {
  submitComplaint,
  getAllComplaints,
  updateComplaintStatus
} = require('../controllers/complaintController');

// Public rate-limited submission endpoint
router.post('/', submitComplaint);

// Protected administrative endpoints (strictly restricted to authenticated staff)
router.get('/', requireAdminAuth, getAllComplaints);
router.put('/:id', requireAdminAuth, updateComplaintStatus);

module.exports = router;

