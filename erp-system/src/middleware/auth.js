const { verifyToken } = require('../utils/auth');
const logger = require('../utils/logger');
const constants = require('../config/constants');
const { APIResponse } = require('../utils/response');

const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json(
        APIResponse.error(constants.MESSAGES.UNAUTHORIZED, 401)
      );
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json(
        APIResponse.error('Invalid or expired token', 401)
      );
    }

    req.user = decoded;
    next();
  } catch (error) {
    logger.error(`Authentication error: ${error.message}`);
    res.status(500).json(APIResponse.error(constants.MESSAGES.ERROR, 500));
  }
};

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json(
        APIResponse.error(constants.MESSAGES.UNAUTHORIZED, 401)
      );
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json(
        APIResponse.error(constants.MESSAGES.FORBIDDEN, 403)
      );
    }

    next();
  };
};

module.exports = {
  authenticate,
  authorize,
};
