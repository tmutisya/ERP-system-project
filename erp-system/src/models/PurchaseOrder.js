const mongoose = require('mongoose');
const constants = require('../config/constants');

const purchaseOrderSchema = new mongoose.Schema(
  {
    poNumber: {
      type: String,
      required: true,
      unique: true,
    },
    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Supplier',
      required: true,
    },
    orderDate: {
      type: Date,
      default: Date.now,
    },
    expectedDeliveryDate: Date,
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
        },
        quantity: Number,
        unitPrice: Number,
        tax: Number,
        total: Number,
      },
    ],
    totalAmount: Number,
    tax: Number,
    shippingCost: Number,
    grandTotal: Number,
    status: {
      type: String,
      enum: ['Draft', 'Confirmed', 'Partial', 'Received', 'Cancelled'],
      default: 'Draft',
    },
    notes: String,
    attachments: [String],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PurchaseOrder', purchaseOrderSchema);
