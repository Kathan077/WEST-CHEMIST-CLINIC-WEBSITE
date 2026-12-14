const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/authMiddleware');
const {
  getBlogCMS,
  updateBlogCMS
} = require('../controllers/blogCMSController');

router.get('/', getBlogCMS);
router.put('/', requireAdminAuth, updateBlogCMS);

module.exports = router;
