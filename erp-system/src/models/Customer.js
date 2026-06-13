const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema(
  {
    customerCode: {
      type: String,
      required: true,
      unique: true,
    },
    customerName: {
      type: String,
      required: true,
    },
    customerType: {
      type: String,
      enum: ['Individual', 'Corporate', 'Government'],
      required: true,
    },
    contactPerson: String,
    email: {
      type: String,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Invalid email'],
    },
    phone: String,
    address: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
    gstin: String,
    panNumber: String,
    creditLimit: Number,
    paymentTerms: String,
    bankDetails: {
      bankName: String,
      accountNumber: String,
      ifscCode: String,
    },
    totalSales: Number,
    outstandingAmount: Number,
    isActive: {
      type: Boolean,
      default: true,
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

module.exports = mongoose.model('Customer', customerSchema);
