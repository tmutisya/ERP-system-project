require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

const logger = require('./src/utils/logger');
const connectDB = require('./src/config/database');
const errorHandler = require('./src/middleware/errorHandler');
const { limiter } = require('./src/middleware/rateLimiter');

// Route imports
const authRoutes = require('./src/routes/authRoutes');
const hrRoutes = require('./src/routes/hrRoutes');
const inventoryRoutes = require('./src/routes/inventoryRoutes');
const accountingRoutes = require('./src/routes/accountingRoutes');
const crmRoutes = require('./src/routes/crmRoutes');

// Initialize Express app
const app = express();

// Trust proxy
app.set('trust proxy', 1);

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true,
}));

// Body parser middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Logging middleware
app.use(morgan('combined', {
  stream: {
    write: (message) => logger.info(message.trim()),
  },
}));

// Rate limiting middleware
app.use('/api/', limiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ERP System is running', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/hr', hrRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/accounting', accountingRoutes);
app.use('/api/crm', crmRoutes);

// Welcome endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'ERP System Multi-Module API',
    version: '1.0.0',
    description: 'Enterprise Resource Planning System with HR, Inventory, Accounting, and CRM modules',
    modules: {
      auth: '/api/auth',
      hr: '/api/hr',
      inventory: '/api/inventory',
      accounting: '/api/accounting',
      crm: '/api/crm',
    },
  });
});

// 404 error handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Resource not found',
    statusCode: 404,
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Database connection and server start
const PORT = process.env.PORT || 5000;
const startServer = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/erp_system', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10,
      minPoolSize: 5,
    });

    logger.info('✅ MongoDB Connected Successfully');

    // Start server
    app.listen(PORT, () => {
      logger.info(`✅ Server running on port ${PORT}`);
      logger.info(`📋 API Documentation available at http://localhost:${PORT}/api`);
      logger.info('🚀 ERP System started successfully');
      logger.info(`🏢 Architecture: Multi-office, Multi-user (200+ users)`);
      logger.info(`📦 Modules: HR, Inventory, Accounting, CRM`);
    });
  } catch (error) {
    logger.error(`❌ Server startup error: ${error.message}`);
    process.exit(1);
  }
};

startServer();

module.exports = app;
