const express = require('express');
const { body } = require('express-validator');
const {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  addActivity,
  createSalesOrder,
  getSalesOrders,
  updateSalesOrder,
  convertLeadToCustomer,
} = require('../controllers/crmController');
const { authenticate, authorize } = require('../middleware/auth');
const { handleValidationErrors } = require('../utils/response');
const constants = require('../config/constants');

const router = express.Router();

// Lead Routes
router.post(
  '/leads',
  authenticate,
  [
    body('leadCode').notEmpty().withMessage('Lead code is required'),
    body('companyName').notEmpty().withMessage('Company name is required'),
    body('contactPerson').notEmpty().withMessage('Contact person is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone').notEmpty().withMessage('Phone is required'),
  ],
  handleValidationErrors,
  createLead
);

router.get('/leads', authenticate, getLeads);
router.get('/leads/:id', authenticate, getLeadById);
router.put('/leads/:id', authenticate, updateLead);
router.post('/leads/:id/activity', authenticate, addActivity);

// Sales Order Routes
router.post(
  '/sales-orders',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.SALES),
  [
    body('orderNumber').notEmpty().withMessage('Order number is required'),
    body('customer').notEmpty().withMessage('Customer is required'),
    body('items').isArray().withMessage('Items must be an array'),
  ],
  handleValidationErrors,
  createSalesOrder
);

router.get('/sales-orders', authenticate, getSalesOrders);
router.put('/sales-orders/:id', authenticate, updateSalesOrder);

// Lead Conversion
router.post(
  '/leads/:leadId/convert-to-customer',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.SALES),
  [body('customerDetails.customerCode').notEmpty().withMessage('Customer code is required')],
  handleValidationErrors,
  convertLeadToCustomer
);

module.exports = router;
