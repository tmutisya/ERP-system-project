const mongoose = require('mongoose');
const constants = require('../config/constants');

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Invalid email format'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
      select: false,
    },
    phone: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      enum: Object.values(constants.DEPARTMENTS),
      required: true,
    },
    role: {
      type: String,
      enum: Object.values(constants.ROLES),
      default: constants.ROLES.EMPLOYEE,
    },
    office: {
      type: String,
      enum: constants.OFFICES,
      required: true,
    },
    profilePicture: {
      type: String,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: Date,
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

userSchema.index({ email: 1 });
userSchema.index({ office: 1, department: 1 });

module.exports = mongoose.model('User', userSchema);
