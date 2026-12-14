const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const {
  getVaccinationCMS,
  updateVaccinationCMS
} = require('../controllers/vaccinationCMSController');

router.get('/', getVaccinationCMS);
router.put('/', requireAdminAuth, updateVaccinationCMS);

module.exports = router;
