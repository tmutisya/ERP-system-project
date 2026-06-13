const User = require('../models/User');
const { hashPassword, comparePassword, generateToken } = require('../utils/auth');
const { APIResponse, asyncHandler } = require('../utils/response');
const constants = require('../config/constants');

exports.register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, phone, department, office, role } = req.body;

  let user = await User.findOne({ email });
  if (user) {
    return res.status(400).json(
      APIResponse.error(constants.MESSAGES.DUPLICATE_ENTRY, 400)
    );
  }

  const hashedPassword = await hashPassword(password);

  user = new User({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    phone,
    department,
    office,
    role: role || constants.ROLES.EMPLOYEE,
  });

  await user.save();

  const token = generateToken(user._id, user.role);

  res.status(201).json(
    APIResponse.success(
      { user: { id: user._id, email: user.email, role: user.role }, token },
      'User registered successfully',
      201
    )
  );
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await comparePassword(password, user.password))) {
    return res.status(401).json(
      APIResponse.error('Invalid email or password', 401)
    );
  }

  if (!user.isActive) {
    return res.status(403).json(
      APIResponse.error('User account is inactive', 403)
    );
  }

  user.lastLogin = new Date();
  await user.save();

  const token = generateToken(user._id, user.role);

  res.json(
    APIResponse.success(
      { user: { id: user._id, email: user.email, role: user.role, office: user.office }, token },
      'Login successful'
    )
  );
});

exports.getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.userId);

  if (!user) {
    return res.status(404).json(
      APIResponse.error(constants.MESSAGES.NOT_FOUND, 404)
    );
  }

  res.json(
    APIResponse.success(user, 'Profile retrieved successfully')
  );
});

exports.updateProfile = asyncHandler(async (req, res) => {
  const { firstName, lastName, phone, profilePicture } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.userId,
    { firstName, lastName, phone, profilePicture, updatedAt: new Date() },
    { new: true, runValidators: true }
  );

  res.json(
    APIResponse.success(user, 'Profile updated successfully')
  );
});

exports.changePassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  const user = await User.findById(req.user.userId).select('+password');

  if (!(await comparePassword(oldPassword, user.password))) {
    return res.status(401).json(
      APIResponse.error('Current password is incorrect', 401)
    );
  }

  user.password = await hashPassword(newPassword);
  await user.save();

  res.json(
    APIResponse.success(null, 'Password changed successfully')
  );
});
