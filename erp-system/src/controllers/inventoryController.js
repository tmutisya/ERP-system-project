const Product = require('../models/Product');
const Supplier = require('../models/Supplier');
const PurchaseOrder = require('../models/PurchaseOrder');
const { APIResponse, asyncHandler } = require('../utils/response');
const constants = require('../config/constants');

// Product Management
exports.createProduct = asyncHandler(async (req, res) => {
  const { productCode, sku } = req.body;

  const existingProduct = await Product.findOne({
    $or: [{ productCode }, { sku }],
  });

  if (existingProduct) {
    return res.status(400).json(APIResponse.error('Product code or SKU already exists', 400));
  }

  const product = new Product(req.body);
  await product.save();

  res.status(201).json(APIResponse.success(product, 'Product created successfully', 201));
});

exports.getProducts = asyncHandler(async (req, res) => {
  const { category, page = 1, limit = 20, search } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (category) filter.category = category;
  if (search) {
    filter.$or = [
      { productName: { $regex: search, $options: 'i' } },
      { productCode: { $regex: search, $options: 'i' } },
    ];
  }

  const products = await Product.find(filter)
    .populate('supplier')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Product.countDocuments(filter);

  res.json(
    APIResponse.success(
      { products, total, page, limit, pages: Math.ceil(total / limit) },
      'Products retrieved successfully'
    )
  );
});

exports.getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('supplier');

  if (!product) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  res.json(APIResponse.success(product, 'Product retrieved successfully'));
});

exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { ...req.body, updatedAt: new Date() },
    { new: true }
  );

  if (!product) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  res.json(APIResponse.success(product, 'Product updated successfully'));
});

// Supplier Management
exports.createSupplier = asyncHandler(async (req, res) => {
  const { supplierCode } = req.body;

  const existingSupplier = await Supplier.findOne({ supplierCode });
  if (existingSupplier) {
    return res.status(400).json(APIResponse.error('Supplier code already exists', 400));
  }

  const supplier = new Supplier(req.body);
  await supplier.save();

  res.status(201).json(APIResponse.success(supplier, 'Supplier created successfully', 201));
});

exports.getSuppliers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const skip = (page - 1) * limit;

  const filter = { isActive: true };
  if (search) {
    filter.$or = [
      { supplierName: { $regex: search, $options: 'i' } },
      { supplierCode: { $regex: search, $options: 'i' } },
    ];
  }

  const suppliers = await Supplier.find(filter)
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Supplier.countDocuments(filter);

  res.json(
    APIResponse.success(
      { suppliers, total, page, limit, pages: Math.ceil(total / limit) },
      'Suppliers retrieved successfully'
    )
  );
});

// Purchase Order Management
exports.createPurchaseOrder = asyncHandler(async (req, res) => {
  const { poNumber, supplier, items } = req.body;

  const existingPO = await PurchaseOrder.findOne({ poNumber });
  if (existingPO) {
    return res.status(400).json(APIResponse.error('PO number already exists', 400));
  }

  let totalAmount = 0;
  let totalTax = 0;

  items.forEach(item => {
    const itemTotal = (item.quantity * item.unitPrice) + (item.tax || 0);
    item.total = itemTotal;
    totalAmount += itemTotal;
    totalTax += item.tax || 0;
  });

  const po = new PurchaseOrder({
    poNumber,
    supplier,
    items,
    totalAmount,
    tax: totalTax,
    grandTotal: totalAmount,
    createdBy: req.user.userId,
  });

  await po.save();

  res.status(201).json(APIResponse.success(po, 'Purchase order created successfully', 201));
});

exports.getPurchaseOrders = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (status) filter.status = status;

  const pos = await PurchaseOrder.find(filter)
    .populate('supplier', 'supplierName supplierCode')
    .populate('createdBy', 'firstName lastName')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await PurchaseOrder.countDocuments(filter);

  res.json(
    APIResponse.success(
      { pos, total, page, limit, pages: Math.ceil(total / limit) },
      'Purchase orders retrieved successfully'
    )
  );
});

exports.updatePurchaseOrder = asyncHandler(async (req, res) => {
  const { status, items } = req.body;

  let po = await PurchaseOrder.findById(req.params.id);

  if (!po) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  if (items) {
    let totalAmount = 0;
    items.forEach(item => {
      const itemTotal = (item.quantity * item.unitPrice) + (item.tax || 0);
      item.total = itemTotal;
      totalAmount += itemTotal;
    });
    po.items = items;
    po.totalAmount = totalAmount;
    po.grandTotal = totalAmount;
  }

  if (status) po.status = status;

  await po.save();

  res.json(APIResponse.success(po, 'Purchase order updated successfully'));
});
