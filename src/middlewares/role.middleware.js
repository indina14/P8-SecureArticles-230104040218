const { error } = require('../utils/response');
const logger = require('../utils/logger');

/**
 * Middleware to check user role
 * @param {string[]} allowedRoles - Array of allowed roles
 */
const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // Check if user is authenticated
      if (!req.user) {
        return error(res, 'Authentication required', 401);
      }

      // Check if user has required role
      if (!allowedRoles.includes(req.user.role)) {
        logger.warn('Access denied - insufficient permissions', {
          userId: req.user.userId,
          userRole: req.user.role,
          requiredRoles: allowedRoles
        });

        return error(
          res,
          'You do not have permission to perform this action',
          403
        );
      }

      logger.debug('Role check passed', {
        userId: req.user.userId,
        role: req.user.role
      });

      next();
    } catch (err) {
      logger.error('Role check failed', { error: err.message });
      return error(res, 'Authorization failed', 403);
    }
  };
};

/**
 * Middleware to check if user owns the resource
 * @param {Function} getResourceOwnerId - Function to get owner ID from request
 */
const requireOwnership = (getResourceOwnerId) => {
  return async (req, res, next) => {
    try {
      // Check if user is authenticated
      if (!req.user) {
        return error(res, 'Authentication required', 401);
      }

      // Admin can access everything
      if (req.user.role === 'admin') {
        return next();
      }

      // Get resource owner ID
      const ownerId = await getResourceOwnerId(req);

      // Check ownership
      if (ownerId.toString() !== req.user.userId) {
        logger.warn('Access denied - not resource owner', {
          userId: req.user.userId,
          ownerId: ownerId
        });

        return error(
          res,
          'You can only modify your own resources',
          403
        );
      }

      next();
    } catch (err) {
      logger.error('Ownership check failed', { error: err.message });
      return error(res, 'Authorization failed', 403);
    }
  };
};

module.exports = {
  requireRole,
  requireOwnership
};