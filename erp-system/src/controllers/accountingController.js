const Invoice = require('../models/Invoice');
const JournalEntry = require('../models/JournalEntry');
const ChartOfAccounts = require('../models/ChartOfAccounts');
const Customer = require('../models/Customer');
const { APIResponse, asyncHandler } = require('../utils/response');
const constants = require('../config/constants');

// Customer Management
exports.createCustomer = asyncHandler(async (req, res) => {
  const { customerCode } = req.body;

  const existingCustomer = await Customer.findOne({ customerCode });
  if (existingCustomer) {
    return res.status(400).json(APIResponse.error('Customer code already exists', 400));
  }

  const customer = new Customer(req.body);
  await customer.save();

  res.status(201).json(APIResponse.success(customer, 'Customer created successfully', 201));
});

exports.getCustomers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const skip = (page - 1) * limit;

  const filter = { isActive: true };
  if (search) {
    filter.$or = [
      { customerName: { $regex: search, $options: 'i' } },
      { customerCode: { $regex: search, $options: 'i' } },
    ];
  }

  const customers = await Customer.find(filter)
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Customer.countDocuments(filter);

  res.json(
    APIResponse.success(
      { customers, total, page, limit, pages: Math.ceil(total / limit) },
      'Customers retrieved successfully'
    )
  );
});

// Invoice Management
exports.createInvoice = asyncHandler(async (req, res) => {
  const { invoiceNumber, customer, items, discount, shippingCost } = req.body;

  const existingInvoice = await Invoice.findOne({ invoiceNumber });
  if (existingInvoice) {
    return res.status(400).json(APIResponse.error('Invoice number already exists', 400));
  }

  let subtotal = 0;
  let totalTax = 0;

  items.forEach(item => {
    subtotal += item.quantity * item.unitPrice;
    totalTax += item.tax || 0;
  });

  const discountAmount = discount?.amount || (subtotal * (discount?.percentage || 0) / 100);
  const totalAmount = subtotal - discountAmount + totalTax + (shippingCost || 0);

  const invoice = new Invoice({
    invoiceNumber,
    customer,
    items,
    subtotal,
    tax: totalTax,
    discount: { ...discount, amount: discountAmount },
    shippingCost,
    totalAmount,
    createdBy: req.user.userId,
  });

  await invoice.save();

  res.status(201).json(APIResponse.success(invoice, 'Invoice created successfully', 201));
});

exports.getInvoices = asyncHandler(async (req, res) => {
  const { status, customer, page = 1, limit = 20 } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (status) filter.status = status;
  if (customer) filter.customer = customer;

  const invoices = await Invoice.find(filter)
    .populate('customer', 'customerName customerCode')
    .populate('createdBy', 'firstName lastName')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Invoice.countDocuments(filter);

  res.json(
    APIResponse.success(
      { invoices, total, page, limit, pages: Math.ceil(total / limit) },
      'Invoices retrieved successfully'
    )
  );
});

exports.updateInvoiceStatus = asyncHandler(async (req, res) => {
  const { status, paymentStatus, amountPaid } = req.body;

  const invoice = await Invoice.findByIdAndUpdate(
    req.params.id,
    { status, paymentStatus, amountPaid, updatedAt: new Date() },
    { new: true }
  );

  if (!invoice) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  res.json(APIResponse.success(invoice, 'Invoice updated successfully'));
});

// Journal Entry Management
exports.createJournalEntry = asyncHandler(async (req, res) => {
  const { entryNumber, accounts, description } = req.body;

  const existingEntry = await JournalEntry.findOne({ entryNumber });
  if (existingEntry) {
    return res.status(400).json(APIResponse.error('Entry number already exists', 400));
  }

  // Validate that debits equal credits
  const totalDebit = accounts.reduce((sum, acc) => sum + (acc.debit || 0), 0);
  const totalCredit = accounts.reduce((sum, acc) => sum + (acc.credit || 0), 0);

  if (Math.abs(totalDebit - totalCredit) > 0.01) {
    return res.status(400).json(APIResponse.error('Debits must equal credits', 400));
  }

  const entry = new JournalEntry({
    entryNumber,
    accounts,
    description,
    createdBy: req.user.userId,
  });

  await entry.save();

  res.status(201).json(APIResponse.success(entry, 'Journal entry created successfully', 201));
});

exports.getJournalEntries = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (status) filter.approvalStatus = status;

  const entries = await JournalEntry.find(filter)
    .populate('createdBy', 'firstName lastName')
    .populate('approvedBy', 'firstName lastName')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await JournalEntry.countDocuments(filter);

  res.json(
    APIResponse.success(
      { entries, total, page, limit, pages: Math.ceil(total / limit) },
      'Journal entries retrieved successfully'
    )
  );
});

exports.approveJournalEntry = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const entry = await JournalEntry.findByIdAndUpdate(
    req.params.id,
    {
      approvalStatus: status,
      approvedBy: req.user.userId,
      approvalDate: new Date(),
      updatedAt: new Date(),
    },
    { new: true }
  );

  if (!entry) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  res.json(APIResponse.success(entry, `Journal entry ${status.toLowerCase()} successfully`));
});

// Chart of Accounts
exports.createChartOfAccounts = asyncHandler(async (req, res) => {
  const { accountCode } = req.body;

  const existingAccount = await ChartOfAccounts.findOne({ accountCode });
  if (existingAccount) {
    return res.status(400).json(APIResponse.error('Account code already exists', 400));
  }

  const account = new ChartOfAccounts(req.body);
  await account.save();

  res.status(201).json(APIResponse.success(account, 'Account created successfully', 201));
});

exports.getChartOfAccounts = asyncHandler(async (req, res) => {
  const { accountType, page = 1, limit = 20 } = req.query;
  const skip = (page - 1) * limit;

  const filter = { isActive: true };
  if (accountType) filter.accountType = accountType;

  const accounts = await ChartOfAccounts.find(filter)
    .skip(skip)
    .limit(parseInt(limit));

  const total = await ChartOfAccounts.countDocuments(filter);

  res.json(
    APIResponse.success(
      { accounts, total, page, limit, pages: Math.ceil(total / limit) },
      'Accounts retrieved successfully'
    )
  );
});
