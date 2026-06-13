# Getting Started with the ERP System

## Pre-requisites
- Node.js version 14+ installed
- MongoDB database (local or cloud)
- Postman or similar API client for testing

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database
Update `.env` file with your MongoDB connection string:
```
MONGODB_URI=mongodb://your_host:27017/erp_system
```

### 3. Start the Server
```bash
npm start
```

You should see:
✅ MongoDB Connected Successfully
✅ Server running on port 5000
🚀 ERP System started successfully

### 4. Test the API
Visit: http://localhost:5000/health

Expected response:
```json
{
  "status": "ERP System is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## First-Time Setup

### Create Admin User
1. Use Postman or curl to register an admin user:
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "firstName": "Admin",
  "lastName": "User",
  "email": "admin@erp.com",
  "password": "admin123",
  "phone": "9876543210",
  "department": "IT",
  "office": "Office1",
  "role": "admin"
}
```

2. Login and get token:
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@erp.com",
  "password": "admin123"
}
```

3. Use the token in subsequent requests:
```bash
GET http://localhost:5000/api/hr/employees
Authorization: Bearer <your_token_here>
```

## Development Tips

### Run with Auto-reload
```bash
npm run dev
```

### Check Logs
- Application logs: `logs/app.log`
- Error logs: `logs/error.log`
- Debug logs: `logs/debug.log`

### Environment Variables
Copy and modify `.env.example` to `.env` for custom configuration

### Useful Links
- API Documentation: http://localhost:5000/api
- Health Check: http://localhost:5000/health

## Common Issues & Solutions

**Issue**: "Cannot connect to MongoDB"
- Solution: Check MongoDB is running and MONGODB_URI is correct

**Issue**: "JWT token invalid"
- Solution: Re-login to get a fresh token

**Issue**: "Port 5000 already in use"
- Solution: Change PORT in .env or kill the process

---

Happy ERP System development! 🚀
