const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const { 
  getAvailableSlots, 
  bookAppointment, 
  getPatientAppointments, 
  cancelAppointment,
  getAppointmentsByMobile,
  getAllAppointments,
  adminApproveAppointment,
  adminRejectAppointment,
  adminRescheduleAppointment,
  getAppointmentById,
  requestRescheduleAppointment
} = require('../controllers/appointmentController');

// Patient-facing routes
router.get('/slots', getAvailableSlots);
router.get('/track', getAppointmentsByMobile);
router.post('/book', bookAppointment);
router.get('/patient/:patientId', getPatientAppointments);
router.put('/:id/cancel', cancelAppointment);
router.put('/:id/request-reschedule', requestRescheduleAppointment);

// Admin-only routes (Protected by Admin JWT)
router.get('/admin/all', requireAdminAuth, getAllAppointments);
router.put('/:id/approve', requireAdminAuth, adminApproveAppointment);
router.put('/:id/reject', requireAdminAuth, adminRejectAppointment);
router.put('/:id/reschedule', requireAdminAuth, adminRescheduleAppointment);

router.get('/:id', getAppointmentById);

module.exports = router;
