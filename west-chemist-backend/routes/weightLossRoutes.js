const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const {
  getWeightLossCMS,
  updateWeightLossCMS
} = require('../controllers/weightLossController');

// Public route to fetch CMS
router.get('/cms', getWeightLossCMS);

// Admin route to update CMS (Protected by Admin JWT)
router.put('/cms', requireAdminAuth, updateWeightLossCMS);

module.exports = router;
