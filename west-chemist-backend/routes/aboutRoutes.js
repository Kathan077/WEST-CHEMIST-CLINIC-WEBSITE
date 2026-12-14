const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const {
  getAboutItems,
  createAboutItem,
  updateAboutItem,
  deleteAboutItem
} = require('../controllers/aboutController');

// Public endpoints
router.get('/', getAboutItems);

// Admin endpoints (Protected by Admin JWT)
router.post('/', requireAdminAuth, createAboutItem);
router.put('/:id', requireAdminAuth, updateAboutItem);
router.delete('/:id', requireAdminAuth, deleteAboutItem);

module.exports = router;
