const mongoose = require('mongoose');
const constants = require('../config/constants');

const employeeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    employeeId: {
      type: String,
      required: true,
      unique: true,
    },
    position: {
      type: String,
      required: true,
    },
    dateOfJoining: {
      type: Date,
      required: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
    },
    address: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
    emergencyContact: {
      name: String,
      phone: String,
      relationship: String,
    },
    bankAccount: {
      bankName: String,
      accountNumber: String,
      ifscCode: String,
    },
    salary: {
      type: Number,
      required: true,
    },
    salaryRevision: [
      {
        date: Date,
        amount: Number,
        reason: String,
      },
    ],
    documents: [
      {
        name: String,
        type: String,
        url: String,
        uploadedAt: Date,
      },
    ],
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

module.exports = mongoose.model('Employee', employeeSchema);
