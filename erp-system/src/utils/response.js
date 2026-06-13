const { validationResult } = require('express-validator');
const logger = require('./logger');
const constants = require('../config/constants');

class APIResponse {
  static success(data = null, message = constants.MESSAGES.SUCCESS, statusCode = 200) {
    return {
      statusCode,
      success: true,
      message,
      data,
    };
  }

  static error(message = constants.MESSAGES.ERROR, statusCode = 400, errors = null) {
    return {
      statusCode,
      success: false,
      message,
      errors,
    };
  }
}

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(err => ({
      field: err.param,
      message: err.msg,
    }));
    return res.status(400).json(
      APIResponse.error(constants.MESSAGES.INVALID_INPUT, 400, formattedErrors)
    );
  }
  next();
};

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch((error) => {
    logger.error(error.message);
    res.status(500).json(APIResponse.error(constants.MESSAGES.ERROR, 500));
  });
};

module.exports = {
  APIResponse,
  handleValidationErrors,
  asyncHandler,
};
