const express = require('express');
const { body } = require('express-validator');
const {
  createCustomer,
  getCustomers,
  createInvoice,
  getInvoices,
  updateInvoiceStatus,
  createJournalEntry,
  getJournalEntries,
  approveJournalEntry,
  createChartOfAccounts,
  getChartOfAccounts,
} = require('../controllers/accountingController');
const { authenticate, authorize } = require('../middleware/auth');
const { handleValidationErrors } = require('../utils/response');
const constants = require('../config/constants');

const router = express.Router();

// Customer Routes
router.post(
  '/customers',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.ACCOUNTANT),
  [
    body('customerCode').notEmpty().withMessage('Customer code is required'),
    body('customerName').notEmpty().withMessage('Customer name is required'),
  ],
  handleValidationErrors,
  createCustomer
);

router.get('/customers', authenticate, getCustomers);

// Invoice Routes
router.post(
  '/invoices',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.ACCOUNTANT, constants.ROLES.SALES),
  [
    body('invoiceNumber').notEmpty().withMessage('Invoice number is required'),
    body('customer').notEmpty().withMessage('Customer is required'),
    body('items').isArray().withMessage('Items must be an array'),
  ],
  handleValidationErrors,
  createInvoice
);

router.get('/invoices', authenticate, getInvoices);
router.put('/invoices/:id/status', authenticate, updateInvoiceStatus);

// Journal Entry Routes
router.post(
  '/journal-entries',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.ACCOUNTANT),
  [
    body('entryNumber').notEmpty().withMessage('Entry number is required'),
    body('accounts').isArray().withMessage('Accounts must be an array'),
  ],
  handleValidationErrors,
  createJournalEntry
);

router.get('/journal-entries', authenticate, getJournalEntries);
router.put(
  '/journal-entries/:id/approve',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.ACCOUNTANT),
  approveJournalEntry
);

// Chart of Accounts Routes
router.post(
  '/chart-of-accounts',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.ACCOUNTANT),
  [
    body('accountCode').notEmpty().withMessage('Account code is required'),
    body('accountName').notEmpty().withMessage('Account name is required'),
    body('accountType').notEmpty().withMessage('Account type is required'),
  ],
  handleValidationErrors,
  createChartOfAccounts
);

router.get('/chart-of-accounts', authenticate, getChartOfAccounts);

module.exports = router;
