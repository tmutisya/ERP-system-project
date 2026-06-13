const mongoose = require('mongoose');

const payrollSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true,
    },
    month: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    baseSalary: Number,
    allowances: {
      hra: Number,
      dearness: Number,
      conveyance: Number,
      medical: Number,
      other: Number,
    },
    deductions: {
      pf: Number,
      esi: Number,
      tax: Number,
      other: Number,
    },
    grossSalary: Number,
    netSalary: Number,
    workingDays: Number,
    presentDays: Number,
    absentDays: Number,
    paymentStatus: {
      type: String,
      enum: ['Pending', 'Processed', 'Paid'],
      default: 'Pending',
    },
    paymentDate: Date,
    paymentMethod: {
      type: String,
      enum: ['Bank Transfer', 'Check', 'Cash'],
    },
    remarks: String,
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

payrollSchema.index({ employeeId: 1, month: 1, year: 1 });

module.exports = mongoose.model('Payroll', payrollSchema);
