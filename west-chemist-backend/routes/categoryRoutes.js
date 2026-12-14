const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const {
  getAllCategories,
  createCategory,
  deleteCategory
} = require('../controllers/categoryController');

router.get('/', getAllCategories);
router.post('/', requireAdminAuth, createCategory);
router.delete('/:id', requireAdminAuth, deleteCategory);

module.exports = router;
