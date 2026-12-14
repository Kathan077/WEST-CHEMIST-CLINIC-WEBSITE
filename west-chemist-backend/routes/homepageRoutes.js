const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const {
  getHomepageContent,
  updateHomepageContent,
  seedHomepageContent
} = require('../controllers/homepageController');

// Public endpoints
router.get('/', getHomepageContent);

// Admin endpoints (Protected by Admin JWT)
router.put('/', requireAdminAuth, updateHomepageContent);
router.post('/seed', requireAdminAuth, seedHomepageContent);

module.exports = router;
