const express = require('express');
const { body } = require('express-validator');
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  createSupplier,
  getSuppliers,
  createPurchaseOrder,
  getPurchaseOrders,
  updatePurchaseOrder,
} = require('../controllers/inventoryController');
const { authenticate, authorize } = require('../middleware/auth');
const { handleValidationErrors } = require('../utils/response');
const constants = require('../config/constants');

const router = express.Router();

// Product Routes
router.post(
  '/products',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.WAREHOUSE),
  [
    body('productCode').notEmpty().withMessage('Product code is required'),
    body('productName').notEmpty().withMessage('Product name is required'),
    body('sku').notEmpty().withMessage('SKU is required'),
    body('costPrice').isNumeric().withMessage('Valid cost price is required'),
    body('sellingPrice').isNumeric().withMessage('Valid selling price is required'),
  ],
  handleValidationErrors,
  createProduct
);

router.get('/products', authenticate, getProducts);
router.get('/products/:id', authenticate, getProductById);
router.put('/products/:id', authenticate, authorize(constants.ROLES.ADMIN, constants.ROLES.WAREHOUSE), updateProduct);

// Supplier Routes
router.post(
  '/suppliers',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.MANAGER),
  [
    body('supplierCode').notEmpty().withMessage('Supplier code is required'),
    body('supplierName').notEmpty().withMessage('Supplier name is required'),
  ],
  handleValidationErrors,
  createSupplier
);

router.get('/suppliers', authenticate, getSuppliers);

// Purchase Order Routes
router.post(
  '/purchase-orders',
  authenticate,
  authorize(constants.ROLES.ADMIN, constants.ROLES.MANAGER, constants.ROLES.WAREHOUSE),
  [
    body('poNumber').notEmpty().withMessage('PO number is required'),
    body('supplier').notEmpty().withMessage('Supplier is required'),
    body('items').isArray().withMessage('Items must be an array'),
  ],
  handleValidationErrors,
  createPurchaseOrder
);

router.get('/purchase-orders', authenticate, getPurchaseOrders);
router.put('/purchase-orders/:id', authenticate, updatePurchaseOrder);

module.exports = router;
