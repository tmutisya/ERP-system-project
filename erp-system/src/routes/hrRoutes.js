const express = require('express');
const { body } = require('express-validator');
const {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  markAttendance,
  getAttendance,
  requestLeave,
  getLeaves,
  approveLeave,
  generatePayroll,
  getPayroll,
} = require('../controllers/hrController');
const { authenticate, authorize } = require('../middleware/auth');
const { handleValidationErrors } = require('../utils/response');
const constants = require('../config/constants');

const router = express.Router();

// Employee Routes
router.post(
  '/employees',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.MANAGER),
  [
    body('employeeId').notEmpty().withMessage('Employee ID is required'),
    body('position').notEmpty().withMessage('Position is required'),
    body('dateOfJoining').isISO8601().withMessage('Valid date is required'),
    body('salary').isNumeric().withMessage('Valid salary is required'),
  ],
  handleValidationErrors,
  createEmployee
);

router.get('/employees', authenticate, getEmployees);
router.get('/employees/:id', authenticate, getEmployeeById);
router.put('/employees/:id', authenticate, authorize(constants.ROLES.ADMIN, constants.ROLES.MANAGER), updateEmployee);

// Attendance Routes
router.post(
  '/attendance',
  authenticate,
  [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('date').isISO8601().withMessage('Valid date is required'),
    body('status').notEmpty().withMessage('Status is required'),
  ],
  handleValidationErrors,
  markAttendance
);

router.get('/attendance', authenticate, getAttendance);

// Leave Routes
router.post(
  '/leaves',
  authenticate,
  [
    body('leaveType').notEmpty().withMessage('Leave type is required'),
    body('startDate').isISO8601().withMessage('Valid start date is required'),
    body('endDate').isISO8601().withMessage('Valid end date is required'),
    body('reason').notEmpty().withMessage('Reason is required'),
  ],
  handleValidationErrors,
  requestLeave
);

router.get('/leaves', authenticate, getLeaves);
router.put(
  '/leaves/:leaveId/approve',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.MANAGER),
  approveLeave
);

// Payroll Routes
router.post(
  '/payroll/generate',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.ACCOUNTANT),
  [
    body('employeeId').notEmpty().withMessage('Employee ID is required'),
    body('month').notEmpty().withMessage('Month is required'),
    body('year').isNumeric().withMessage('Valid year is required'),
    body('baseSalary').isNumeric().withMessage('Valid salary is required'),
  ],
  handleValidationErrors,
  generatePayroll
);

router.get('/payroll', authenticate, getPayroll);

module.exports = router;
