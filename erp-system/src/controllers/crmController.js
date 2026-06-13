const Lead = require('../models/Lead');
const SalesOrder = require('../models/SalesOrder');
const Customer = require('../models/Customer');
const { APIResponse, asyncHandler } = require('../utils/response');
const constants = require('../config/constants');

// Lead Management
exports.createLead = asyncHandler(async (req, res) => {
  const { leadCode } = req.body;

  const existingLead = await Lead.findOne({ leadCode });
  if (existingLead) {
    return res.status(400).json(APIResponse.error('Lead code already exists', 400));
  }

  const lead = new Lead({
    ...req.body,
    assignedTo: req.body.assignedTo || req.user.userId,
  });

  await lead.save();

  res.status(201).json(APIResponse.success(lead, 'Lead created successfully', 201));
});

exports.getLeads = asyncHandler(async (req, res) => {
  const { status, assignedTo, page = 1, limit = 20, search } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (status) filter.leadStatus = status;
  if (assignedTo) filter.assignedTo = assignedTo;
  if (search) {
    filter.$or = [
      { companyName: { $regex: search, $options: 'i' } },
      { contactPerson: { $regex: search, $options: 'i' } },
    ];
  }

  const leads = await Lead.find(filter)
    .populate('assignedTo', 'firstName lastName email')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Lead.countDocuments(filter);

  res.json(
    APIResponse.success(
      { leads, total, page, limit, pages: Math.ceil(total / limit) },
      'Leads retrieved successfully'
    )
  );
});

exports.getLeadById = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id)
    .populate('assignedTo', 'firstName lastName email')
    .populate('activities.createdBy', 'firstName lastName');

  if (!lead) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  res.json(APIResponse.success(lead, 'Lead retrieved successfully'));
});

exports.updateLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { ...req.body, updatedAt: new Date() },
    { new: true }
  ).populate('assignedTo', 'firstName lastName email');

  if (!lead) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  res.json(APIResponse.success(lead, 'Lead updated successfully'));
});

exports.addActivity = asyncHandler(async (req, res) => {
  const { activityType, description } = req.body;

  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    {
      $push: {
        activities: {
          activityType,
          date: new Date(),
          description,
          createdBy: req.user.userId,
        },
      },
      updatedAt: new Date(),
    },
    { new: true }
  ).populate('activities.createdBy', 'firstName lastName');

  if (!lead) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  res.json(APIResponse.success(lead, 'Activity added successfully'));
});

// Sales Order Management
exports.createSalesOrder = asyncHandler(async (req, res) => {
  const { orderNumber, customer, items, shippingCost } = req.body;

  const existingOrder = await SalesOrder.findOne({ orderNumber });
  if (existingOrder) {
    return res.status(400).json(APIResponse.error('Order number already exists', 400));
  }

  let subtotal = 0;
  let totalTax = 0;

  items.forEach(item => {
    const itemDiscountAmount = (item.quantity * item.unitPrice) * (item.discount || 0) / 100;
    const itemAmount = (item.quantity * item.unitPrice) - itemDiscountAmount + (item.tax || 0);
    item.total = itemAmount;
    subtotal += itemAmount;
    totalTax += item.tax || 0;
  });

  const totalAmount = subtotal + (shippingCost || 0);

  const order = new SalesOrder({
    orderNumber,
    customer,
    items,
    subtotal,
    tax: totalTax,
    shippingCost,
    totalAmount,
    assignedTo: req.body.assignedTo || req.user.userId,
    createdBy: req.user.userId,
  });

  await order.save();

  res.status(201).json(APIResponse.success(order, 'Sales order created successfully', 201));
});

exports.getSalesOrders = asyncHandler(async (req, res) => {
  const { status, customer, assignedTo, page = 1, limit = 20 } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (status) filter.status = status;
  if (customer) filter.customer = customer;
  if (assignedTo) filter.assignedTo = assignedTo;

  const orders = await SalesOrder.find(filter)
    .populate('customer', 'customerName customerCode')
    .populate('assignedTo', 'firstName lastName')
    .populate('createdBy', 'firstName lastName')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await SalesOrder.countDocuments(filter);

  res.json(
    APIResponse.success(
      { orders, total, page, limit, pages: Math.ceil(total / limit) },
      'Sales orders retrieved successfully'
    )
  );
});

exports.updateSalesOrder = asyncHandler(async (req, res) => {
  const { status, paymentStatus } = req.body;

  const order = await SalesOrder.findByIdAndUpdate(
    req.params.id,
    { status, paymentStatus, updatedAt: new Date() },
    { new: true }
  )
    .populate('customer', 'customerName')
    .populate('assignedTo', 'firstName lastName');

  if (!order) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  res.json(APIResponse.success(order, 'Sales order updated successfully'));
});

exports.convertLeadToCustomer = asyncHandler(async (req, res) => {
  const { leadId, customerDetails } = req.body;

  const lead = await Lead.findById(leadId);
  if (!lead) {
    return res.status(404).json(APIResponse.error('Lead not found', 404));
  }

  const customer = new Customer({
    customerCode: customerDetails.customerCode,
    customerName: lead.companyName,
    contactPerson: lead.contactPerson,
    email: lead.email,
    phone: lead.phone,
    address: lead.address,
    city: lead.city,
    state: lead.state,
    country: lead.country,
    ...customerDetails,
  });

  await customer.save();

  await Lead.findByIdAndUpdate(leadId, {
    leadStatus: constants.LEAD_STATUS.WON,
    updatedAt: new Date(),
  });

  res.status(201).json(
    APIResponse.success(
      { customer, leadConverted: true },
      'Lead converted to customer successfully',
      201
    )
  );
});
