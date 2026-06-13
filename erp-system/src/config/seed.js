/**
 * Seed file to populate database with demo data
 * Run: node src/config/seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Employee = require('../models/Employee');
const Product = require('../models/Product');
const Supplier = require('../models/Supplier');
const Customer = require('../models/Customer');
const Lead = require('../models/Lead');
const { hashPassword } = require('../utils/auth');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/erp_system', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Employee.deleteMany({});
    await Product.deleteMany({});
    await Supplier.deleteMany({});
    await Customer.deleteMany({});
    await Lead.deleteMany({});

    console.log('Cleared existing data');

    // Create demo users
    const users = [];
    const demoUsers = [
      {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@erp.com',
        password: await hashPassword('admin123'),
        phone: '9876543210',
        department: 'IT',
        office: 'Office1',
        role: 'admin',
      },
      {
        firstName: 'Manager',
        lastName: 'HR',
        email: 'manager@erp.com',
        password: await hashPassword('manager123'),
        phone: '9876543211',
        department: 'HR',
        office: 'Office1',
        role: 'manager',
      },
      {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@erp.com',
        password: await hashPassword('john123'),
        phone: '9876543212',
        department: 'Sales',
        office: 'Office2',
        role: 'sales',
      },
      {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@erp.com',
        password: await hashPassword('jane123'),
        phone: '9876543213',
        department: 'Finance',
        office: 'Office3',
        role: 'accountant',
      },
    ];

    for (const userData of demoUsers) {
      const user = await User.create(userData);
      users.push(user);
      console.log(`Created user: ${user.email}`);
    }

    // Create demo employees
    const employees = [
      {
        userId: users[0]._id,
        employeeId: 'EMP001',
        position: 'System Administrator',
        dateOfJoining: new Date('2023-01-15'),
        dateOfBirth: new Date('1990-05-20'),
        salary: 60000,
        department: 'IT',
        office: 'Office1',
      },
      {
        userId: users[1]._id,
        employeeId: 'EMP002',
        position: 'HR Manager',
        dateOfJoining: new Date('2023-02-10'),
        dateOfBirth: new Date('1988-03-15'),
        salary: 55000,
        department: 'HR',
        office: 'Office1',
      },
    ];

    for (const empData of employees) {
      const emp = await Employee.create(empData);
      console.log(`Created employee: ${emp.employeeId}`);
    }

    // Create demo suppliers
    const suppliers = [
      {
        supplierCode: 'SUP001',
        supplierName: 'Tech Supplies Inc',
        contactPerson: 'John Supplier',
        email: 'john@techsupplies.com',
        phone: '9876543220',
        address: '123 Supply St',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        gstin: 'GST123456789',
      },
      {
        supplierCode: 'SUP002',
        supplierName: 'Global Parts Ltd',
        contactPerson: 'Sarah Parts',
        email: 'sarah@globalparts.com',
        phone: '9876543221',
        address: '456 Parts Ave',
        city: 'Los Angeles',
        state: 'CA',
        country: 'USA',
        gstin: 'GST987654321',
      },
    ];

    for (const supData of suppliers) {
      const sup = await Supplier.create(supData);
      console.log(`Created supplier: ${sup.supplierCode}`);
    }

    // Create demo products
    const products = [
      {
        productCode: 'PROD001',
        productName: 'Laptop Computer',
        category: 'Electronics',
        description: 'High performance laptop',
        sku: 'SKU-LAP-001',
        unitOfMeasure: 'Unit',
        costPrice: 30000,
        sellingPrice: 50000,
        reorderLevel: 10,
        quantity: 50,
      },
      {
        productCode: 'PROD002',
        productName: 'Office Chair',
        category: 'Furniture',
        description: 'Ergonomic office chair',
        sku: 'SKU-CHAIR-001',
        unitOfMeasure: 'Unit',
        costPrice: 5000,
        sellingPrice: 8000,
        reorderLevel: 20,
        quantity: 100,
      },
      {
        productCode: 'PROD003',
        productName: 'Monitor',
        category: 'Electronics',
        description: '27 inch monitor',
        sku: 'SKU-MON-001',
        unitOfMeasure: 'Unit',
        costPrice: 12000,
        sellingPrice: 18000,
        reorderLevel: 15,
        quantity: 75,
      },
    ];

    for (const prodData of products) {
      const prod = await Product.create(prodData);
      console.log(`Created product: ${prod.productCode}`);
    }

    // Create demo customers
    const customers = [
      {
        customerCode: 'CUST001',
        customerName: 'ABC Corporation',
        customerType: 'Corporate',
        contactPerson: 'Mr. ABC',
        email: 'contact@abccorp.com',
        phone: '9876543230',
        address: '789 Business Blvd',
        city: 'Chicago',
        state: 'IL',
        country: 'USA',
        creditLimit: 500000,
      },
      {
        customerCode: 'CUST002',
        customerName: 'XYZ Enterprises',
        customerType: 'Corporate',
        contactPerson: 'Ms. XYZ',
        email: 'info@xyzenterprises.com',
        phone: '9876543231',
        address: '321 Enterprise Way',
        city: 'Boston',
        state: 'MA',
        country: 'USA',
        creditLimit: 750000,
      },
    ];

    for (const custData of customers) {
      const cust = await Customer.create(custData);
      console.log(`Created customer: ${cust.customerCode}`);
    }

    // Create demo leads
    const leads = [
      {
        leadCode: 'LEAD001',
        companyName: 'Startup Tech Inc',
        contactPerson: 'Mike Startup',
        designation: 'CEO',
        email: 'mike@startuptech.com',
        phone: '9876543240',
        address: '555 Innovation Dr',
        city: 'San Francisco',
        state: 'CA',
        country: 'USA',
        industryType: 'Software',
        leadSource: 'Website',
        assignedTo: users[2]._id,
      },
      {
        leadCode: 'LEAD002',
        companyName: 'Growth Partners',
        contactPerson: 'Lisa Growth',
        designation: 'Director',
        email: 'lisa@growthpartners.com',
        phone: '9876543241',
        address: '777 Growth St',
        city: 'Austin',
        state: 'TX',
        country: 'USA',
        industryType: 'Consulting',
        leadSource: 'Referral',
        assignedTo: users[2]._id,
      },
    ];

    for (const leadData of leads) {
      const lead = await Lead.create(leadData);
      console.log(`Created lead: ${lead.leadCode}`);
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\nDemo Accounts:');
    console.log('Admin: admin@erp.com / admin123');
    console.log('Manager: manager@erp.com / manager123');
    console.log('Sales: john@erp.com / john123');
    console.log('Accountant: jane@erp.com / jane123');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
