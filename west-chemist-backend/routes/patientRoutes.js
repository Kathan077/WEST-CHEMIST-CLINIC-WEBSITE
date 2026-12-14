const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const { 
  registerOrFindPatient, 
  getAllPatients, 
  getPatientById,
  updatePatientStatus
} = require('../controllers/patientController');

// Patient registration/lookup (Step 1 - Public)
router.post('/register-or-find', registerOrFindPatient);

// Administrative endpoints (Protected by Admin JWT)
router.get('/', requireAdminAuth, getAllPatients);
router.get('/:id', requireAdminAuth, getPatientById);
router.put('/:id/status', requireAdminAuth, updatePatientStatus);


module.exports = router;
