const Employee = require('../models/Employee');
const Attendance = require('../models/Attendance');
const Leave = require('../models/Leave');
const Payroll = require('../models/Payroll');
const { APIResponse, asyncHandler } = require('../utils/response');
const constants = require('../config/constants');

// Employee Management
exports.createEmployee = asyncHandler(async (req, res) => {
  const { userId, employeeId, position, dateOfJoining, dateOfBirth, salary, ...rest } = req.body;

  const existingEmployee = await Employee.findOne({ employeeId });
  if (existingEmployee) {
    return res.status(400).json(APIResponse.error('Employee ID already exists', 400));
  }

  const employee = new Employee({
    userId,
    employeeId,
    position,
    dateOfJoining,
    dateOfBirth,
    salary,
    ...rest,
  });

  await employee.save();

  res.status(201).json(
    APIResponse.success(employee, 'Employee created successfully', 201)
  );
});

exports.getEmployees = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, office, department } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (office) filter.office = office;
  if (department) filter.department = department;

  const employees = await Employee.find(filter)
    .populate('userId', 'firstName lastName email phone')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Employee.countDocuments(filter);

  res.json(
    APIResponse.success(
      { employees, total, page, limit, pages: Math.ceil(total / limit) },
      'Employees retrieved successfully'
    )
  );
});

exports.getEmployeeById = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id).populate('userId');

  if (!employee) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  res.json(APIResponse.success(employee, 'Employee retrieved successfully'));
});

exports.updateEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(
    req.params.id,
    { ...req.body, updatedAt: new Date() },
    { new: true, runValidators: true }
  );

  if (!employee) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  res.json(APIResponse.success(employee, 'Employee updated successfully'));
});

// Attendance Management
exports.markAttendance = asyncHandler(async (req, res) => {
  const { userId, date, status, checkInTime, checkOutTime, office } = req.body;

  let attendance = await Attendance.findOne({
    userId,
    date: new Date(date),
  });

  if (attendance) {
    attendance.status = status;
    attendance.checkInTime = checkInTime;
    attendance.checkOutTime = checkOutTime;
    await attendance.save();
  } else {
    attendance = new Attendance({
      userId,
      date,
      status,
      checkInTime,
      checkOutTime,
      office,
    });
    await attendance.save();
  }

  res.status(201).json(APIResponse.success(attendance, 'Attendance marked successfully', 201));
});

exports.getAttendance = asyncHandler(async (req, res) => {
  const { userId, startDate, endDate, page = 1, limit = 20 } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (userId) filter.userId = userId;
  if (startDate && endDate) {
    filter.date = {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    };
  }

  const attendance = await Attendance.find(filter)
    .populate('userId', 'firstName lastName email')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Attendance.countDocuments(filter);

  res.json(
    APIResponse.success(
      { attendance, total, page, limit, pages: Math.ceil(total / limit) },
      'Attendance retrieved successfully'
    )
  );
});

// Leave Management
exports.requestLeave = asyncHandler(async (req, res) => {
  const { userId, leaveType, startDate, endDate, reason } = req.body;

  const leave = new Leave({
    userId,
    leaveType,
    startDate,
    endDate,
    reason,
    numberOfDays: Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)),
  });

  await leave.save();

  res.status(201).json(APIResponse.success(leave, 'Leave request submitted', 201));
});

exports.getLeaves = asyncHandler(async (req, res) => {
  const { userId, status, page = 1, limit = 20 } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (userId) filter.userId = userId;
  if (status) filter.status = status;

  const leaves = await Leave.find(filter)
    .populate('userId', 'firstName lastName email')
    .populate('approvedBy', 'firstName lastName')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Leave.countDocuments(filter);

  res.json(
    APIResponse.success(
      { leaves, total, page, limit, pages: Math.ceil(total / limit) },
      'Leaves retrieved successfully'
    )
  );
});

exports.approveLeave = asyncHandler(async (req, res) => {
  const { leaveId } = req.params;
  const { approvalStatus, comments } = req.body;

  const leave = await Leave.findByIdAndUpdate(
    leaveId,
    {
      status: approvalStatus,
      approvedBy: req.user.userId,
      approvalDate: new Date(),
      comments,
      updatedAt: new Date(),
    },
    { new: true }
  );

  if (!leave) {
    return res.status(404).json(APIResponse.error(constants.MESSAGES.NOT_FOUND, 404));
  }

  res.json(APIResponse.success(leave, `Leave ${approvalStatus.toLowerCase()} successfully`));
});

// Payroll Management
exports.generatePayroll = asyncHandler(async (req, res) => {
  const { employeeId, month, year, baseSalary, allowances, deductions, workingDays, presentDays } = req.body;

  const totalAllowances = Object.values(allowances).reduce((a, b) => a + b, 0);
  const totalDeductions = Object.values(deductions).reduce((a, b) => a + b, 0);
  const grossSalary = baseSalary + totalAllowances;
  const netSalary = grossSalary - totalDeductions;

  const payroll = new Payroll({
    employeeId,
    month,
    year,
    baseSalary,
    allowances,
    deductions,
    grossSalary,
    netSalary,
    workingDays,
    presentDays,
    absentDays: workingDays - presentDays,
  });

  await payroll.save();

  res.status(201).json(APIResponse.success(payroll, 'Payroll generated successfully', 201));
});

exports.getPayroll = asyncHandler(async (req, res) => {
  const { employeeId, month, year, page = 1, limit = 20 } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (employeeId) filter.employeeId = employeeId;
  if (month) filter.month = month;
  if (year) filter.year = parseInt(year);

  const payrolls = await Payroll.find(filter)
    .populate('employeeId', 'userId')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Payroll.countDocuments(filter);

  res.json(
    APIResponse.success(
      { payrolls, total, page, limit, pages: Math.ceil(total / limit) },
      'Payroll retrieved successfully'
    )
  );
});
