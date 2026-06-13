const mongoose = require('mongoose');
const constants = require('../config/constants');

const attendanceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(constants.ATTENDANCE_STATUS),
      required: true,
    },
    checkInTime: Date,
    checkOutTime: Date,
    hoursWorked: Number,
    notes: String,
    office: {
      type: String,
      enum: constants.OFFICES,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

attendanceSchema.index({ userId: 1, date: 1 });

module.exports = mongoose.model('Attendance', attendanceSchema);
