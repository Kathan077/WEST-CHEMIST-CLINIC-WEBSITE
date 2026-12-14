const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const {
  getServicesCMS,
  updateServicesCMS
} = require('../controllers/servicesCMSController');

// Public route to get Services CMS data
router.get('/', getServicesCMS);

// Admin route to update Services CMS data (Protected by Admin JWT)
router.put('/', requireAdminAuth, updateServicesCMS);

module.exports = router;
