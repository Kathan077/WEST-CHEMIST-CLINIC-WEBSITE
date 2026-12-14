const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const {
  getSchedulesAndHolidays,
  bulkSaveSchedules,
  bulkSaveHolidays,
  removeHolidays,
  clearSchedules,
  toggleClinicStatus,
  importSchedules
} = require('../controllers/scheduleController');

// Retrieve all scheduling settings (Public for booking calendar)
router.get('/', getSchedulesAndHolidays);

// Admin schedule write endpoints (Protected by Admin JWT)
router.post('/bulk-save', requireAdminAuth, bulkSaveSchedules);
router.post('/clinic-toggle', requireAdminAuth, toggleClinicStatus);
router.post('/holiday-bulk', requireAdminAuth, bulkSaveHolidays);
router.post('/holiday-remove', requireAdminAuth, removeHolidays);
router.post('/clear', requireAdminAuth, clearSchedules);
router.post('/import', requireAdminAuth, importSchedules);

module.exports = router;
