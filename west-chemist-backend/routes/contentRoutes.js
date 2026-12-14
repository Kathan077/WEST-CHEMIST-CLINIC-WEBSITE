const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const {
  getAllContents,
  getContentByKey,
  updateContentByKey
} = require('../controllers/contentController');

// Public endpoints
router.get('/', getAllContents);
router.get('/:key', getContentByKey);

// Admin endpoints (Protected by Admin JWT)
router.put('/:key', requireAdminAuth, updateContentByKey);

module.exports = router;
