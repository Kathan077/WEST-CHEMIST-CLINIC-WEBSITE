const jwt = require('jsonwebtoken');

/**
 * Resolve JWT secret consistently with adminController.
 */
const getJwtSecret = () => {
  if (process.env.JWT_SECRET) {
    return process.env.JWT_SECRET;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET environment variable must be configured in production');
  }
  return 'dev_only_west_chemist_jwt_secret';
};

/**
 * Require a valid Admin JWT token on protected administrative/patient-data endpoints.
 */
const requireAdminAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please sign in to the admin portal.'
      });
    }

    const token = authHeader.slice(7).trim();
    if (!token || token === 'null' || token === 'undefined') {
      return res.status(401).json({
        success: false,
        message: 'Invalid or missing authentication token.'
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    if (!decoded || decoded.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Administrator privileges required.'
      });
    }

    req.admin = decoded;
    return next();
  } catch (error) {
    const isExpired = error.name === 'TokenExpiredError';
    return res.status(401).json({
      success: false,
      message: isExpired
        ? 'Your admin session has expired. Please sign in again.'
        : 'Invalid authentication token.'
    });
  }
};

module.exports = {
  requireAdminAuth,
  getJwtSecret
};

