# 🚀 COMMAND REFERENCE - ERP System

## Installation & Setup

### 1. Navigate to Project
```bash
cd "c:\Users\Admin\ERP sYstem\erp-system"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
- Copy `.env.example` to `.env`
- Update `MONGODB_URI` in `.env` with your database connection

### 4. Start Server
```bash
npm start
```

### 5. Optional: Seed Demo Data
```bash
npm run seed
```

---

## Running Commands

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Seed Database with Demo Data
```bash
npm run seed
```

### Generate Seed Data Script Location
```
src/config/seed.js
```

---

## Testing Endpoints

### Health Check
```bash
curl http://localhost:5000/health
```

### API Root
```bash
curl http://localhost:5000/api
```

### Register New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@erp.com",
    "password": "secure123",
    "phone": "9876543210",
    "department": "HR",
    "office": "Office1",
    "role": "employee"
  }'
```

### Login to Get Token
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@erp.com",
    "password": "secure123"
  }'
```

### Get List of Employees (requires token)
```bash
curl -X GET "http://localhost:5000/api/hr/employees?page=1&limit=20" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Employee
```bash
curl -X POST http://localhost:5000/api/hr/employees \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "userId": "USER_ID",
    "employeeId": "EMP001",
    "position": "Manager",
    "dateOfJoining": "2024-01-15",
    "dateOfBirth": "1990-05-20",
    "salary": 50000
  }'
```

### Create Product
```bash
curl -X POST http://localhost:5000/api/inventory/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "productCode": "PROD001",
    "productName": "Laptop",
    "category": "Electronics",
    "sku": "SKU-001",
    "costPrice": 30000,
    "sellingPrice": 50000
  }'
```

### Create Lead
```bash
curl -X POST http://localhost:5000/api/crm/leads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "leadCode": "LEAD001",
    "companyName": "Tech Startup",
    "contactPerson": "Jane",
    "email": "jane@startup.com",
    "phone": "9876543210"
  }'
```

---

## Environment Configuration

### .env File Variables
```
# Port Configuration
PORT=5000

# Environment
NODE_ENV=development    # or "production"

# Database
MONGODB_URI=mongodb://localhost:27017/erp_system

# JWT Authentication
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d

# CORS Settings
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001

# Logging
LOG_LEVEL=info

# File Upload
MAX_FILE_SIZE=52428800
UPLOAD_PATH=./uploads

# Multi-office Configuration
OFFICES=Office1,Office2,Office3
```

---

## MongoDB Setup

### Option 1: Local MongoDB
```bash
# Windows: Start MongoDB service
net start MongoDB

# Linux/Mac: Start MongoDB
mongod
```

### Option 2: MongoDB Atlas (Cloud)
1. Create account at mongodb.com
2. Create a cluster
3. Get connection string
4. Update MONGODB_URI in .env
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/erp_system
```

---

## Database Models

### Check Database Content
```bash
# Connect to MongoDB CLI
mongosh

# Use database
use erp_system

# List all collections
show collections

# Check users collection
db.users.find()

# Check employees
db.employees.find()

# Count records
db.users.countDocuments()
```

---

## Logs & Debugging

### Application Logs Location
```
logs/app.log      - Application events
logs/error.log    - Error records
logs/debug.log    - Debug information
```

### View Logs
```bash
# Windows: View app logs
type logs\app.log

# Linux/Mac: View app logs
cat logs/app.log

# Tail logs (continuous)
tail -f logs/app.log
```

---

## Port Management

### Check If Port 5000 is In Use
```bash
# Windows: Check port
netstat -ano | findstr :5000

# Linux/Mac: Check port
lsof -i :5000
```

### Kill Process Using Port 5000
```bash
# Windows: Kill process
taskkill /PID <PID> /F

# Linux/Mac: Kill process
kill -9 <PID>
```

### Use Different Port
- Edit `.env` and change `PORT=5001` (or any available port)

---

## API Response Examples

### Successful Response
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Operation successful",
  "data": {
    "id": "123",
    "name": "John Doe"
  }
}
```

### Error Response
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Invalid input provided",
  "errors": [
    {
      "field": "email",
      "message": "Valid email is required"
    }
  ]
}
```

### Paginated Response
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Employees retrieved successfully",
  "data": {
    "employees": [...],
    "total": 150,
    "page": 1,
    "limit": 20,
    "pages": 8
  }
}
```

---

## Development Workflow

### 1. Start Development Server
```bash
npm run dev
```

### 2. Edit Code
- Make changes to files in `src/` directory
- Server auto-reloads with nodemon

### 3. Test Changes
- Use Postman or cURL to test endpoints
- Check logs for errors

### 4. Debug Issues
- Check `logs/error.log` for errors
- Use `NODE_ENV=development` for detailed logging
- Add console.log statements

### 5. Commit Changes
```bash
git add .
git commit -m "Description of changes"
```

---

## Performance Tips

### Enable Compression (Optional)
```bash
# Install compression
npm install compression
```

### Use Redis for Caching (Optional)
```bash
# Install redis
npm install redis
```

### Connection Pool Optimization
- Already configured in `src/config/database.js`
- Min: 5, Max: 10 connections
- Adjust if needed based on load

---

## Troubleshooting Commands

### Clear Logs
```bash
# Windows
del logs\*.log

# Linux/Mac
rm logs/*.log
```

### Restart Database Connection
```bash
# Edit .env with new connection string
# Restart server
npm start
```

### Reinstall Dependencies
```bash
# Remove node_modules and package-lock
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Check Node Version
```bash
node --version
npm --version
```

---

## Package.json Scripts

```json
{
  "scripts": {
    "start": "node server.js",           // Production
    "dev": "nodemon server.js",          // Development with auto-reload
    "seed": "node src/config/seed.js"    // Populate demo data
  }
}
```

---

## Additional Resources

### Documentation Files
- `README.md` - Complete documentation
- `QUICK_START.md` - Quick setup guide
- `ARCHITECTURE.md` - System architecture
- `PROJECT_SUMMARY.md` - Project overview
- `POSTMAN_COLLECTION.js` - API examples

### External Resources
- MongoDB: https://docs.mongodb.com
- Express: https://expressjs.com
- JWT: https://jwt.io
- REST API Best Practices: https://restfulapi.net

---

## System Health Check

### Verify Everything is Working
```bash
# 1. Check MongoDB
mongosh  # Should connect successfully

# 2. Check Node.js
node --version

# 3. Check Dependencies
npm list

# 4. Start Server
npm start

# 5. Test API
curl http://localhost:5000/health

# Expected: {"status": "ERP System is running", ...}
```

---

## Contact & Support

For issues or questions:
1. Check documentation files
2. Review error logs in `logs/error.log`
3. Check MongoDB connection
4. Verify .env configuration

---

**Last Updated**: 2024  
**Version**: 1.0.0

Happy Coding! 🚀
