const mongoose = require('mongoose');
const constants = require('../config/constants');

const leadSchema = new mongoose.Schema(
  {
    leadCode: {
      type: String,
      required: true,
      unique: true,
    },
    companyName: {
      type: String,
      required: true,
    },
    contactPerson: {
      type: String,
      required: true,
    },
    designation: String,
    email: {
      type: String,
      required: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Invalid email'],
    },
    phone: {
      type: String,
      required: true,
    },
    address: String,
    city: String,
    state: String,
    country: String,
    industryType: String,
    companySize: String,
    leadSource: {
      type: String,
      enum: ['Email', 'Phone', 'Website', 'Referral', 'Social Media', 'Trade Show'],
    },
    leadStatus: {
      type: String,
      enum: Object.values(constants.LEAD_STATUS),
      default: constants.LEAD_STATUS.NEW,
    },
    expectedValue: Number,
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    notes: String,
    documents: [String],
    activities: [
      {
        activityType: String,
        date: Date,
        description: String,
        createdBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
      },
    ],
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

leadSchema.index({ leadStatus: 1, assignedTo: 1 });

module.exports = mongoose.model('Lead', leadSchema);
