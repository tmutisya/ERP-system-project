# 🏢 ERP System - Multi-Module Enterprise Resource Planning

A comprehensive, production-ready ERP system built with Node.js, Express, and MongoDB. Designed to serve 200+ users across multiple offices with integrated HR, Inventory, Accounting, and CRM modules.

## 📋 Features

### 🧑‍💼 HR Module
- **Employee Management**: Create and manage employee records with detailed profiles, salary information, and documents
- **Attendance Tracking**: Daily attendance marking with check-in/out times and status tracking
- **Leave Management**: Leave request, approval, and tracking system with multiple leave types
- **Payroll Management**: Automated payroll calculation with allowances, deductions, and salary revisions

### 📦 Inventory Module
- **Product Management**: Comprehensive product catalog with SKU, pricing, and warehouse tracking
- **Supplier Management**: Supplier information, ratings, and lead times
- **Purchase Orders**: Create, track, and manage supplier purchase orders
- **Stock Management**: Real-time inventory status and reorder level tracking

### 💰 Accounting Module
- **Customer Management**: Customer profiles with credit limits and payment terms
- **Invoice Management**: Create, send, and track invoices with payment status
- **Journal Entries**: Double-entry bookkeeping with approval workflow
- **Chart of Accounts**: Account hierarchy and financial structure management

### 🎯 CRM Module
- **Lead Management**: Track leads from creation through conversion with activity logs
- **Sales Orders**: Create and manage customer sales orders
- **Lead Conversion**: Convert qualified leads to customers
- **Activity Tracking**: Record interactions and follow-ups

## 🛠️ Tech Stack

- **Runtime**: Node.js 14+
- **Framework**: Express.js 4.x
- **Database**: MongoDB 4.x+
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express Validator
- **Security**: Helmet, CORS, Rate Limiting, bcryptjs
- **Logging**: Custom logger with file output

## 📦 Installation

### Prerequisites
- Node.js v14 or higher
- npm v6 or higher
- MongoDB v4 or higher (local or cloud)

### Setup Steps

1. **Clone/Download the project**
   ```bash
   cd erp-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```

4. **Update .env with your settings**
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/erp_system
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   ```

5. **Start the server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

6. **Access the API**
   - Health Check: `http://localhost:5000/health`
   - API Root: `http://localhost:5000/api`

## 🔐 Authentication

All endpoints (except `/api/auth/register` and `/api/auth/login`) require JWT authentication.

### Login to get token
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Use token in requests
```bash
GET http://localhost:5000/api/hr/employees
Authorization: Bearer <your_token_here>
```

## 📚 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - User login
- `GET /profile` - Get user profile
- `PUT /profile` - Update profile
- `POST /change-password` - Change password

### HR Module (`/api/hr`)
- `POST /employees` - Create employee
- `GET /employees` - List employees
- `GET /employees/:id` - Get employee details
- `PUT /employees/:id` - Update employee
- `POST /attendance` - Mark attendance
- `GET /attendance` - Get attendance records
- `POST /leaves` - Request leave
- `GET /leaves` - Get leave requests
- `PUT /leaves/:leaveId/approve` - Approve/reject leave
- `POST /payroll/generate` - Generate payroll
- `GET /payroll` - Get payroll records

### Inventory Module (`/api/inventory`)
- `POST /products` - Create product
- `GET /products` - List products
- `GET /products/:id` - Get product details
- `PUT /products/:id` - Update product
- `POST /suppliers` - Create supplier
- `GET /suppliers` - List suppliers
- `POST /purchase-orders` - Create PO
- `GET /purchase-orders` - List POs
- `PUT /purchase-orders/:id` - Update PO

### Accounting Module (`/api/accounting`)
- `POST /customers` - Create customer
- `GET /customers` - List customers
- `POST /invoices` - Create invoice
- `GET /invoices` - List invoices
- `PUT /invoices/:id/status` - Update invoice status
- `POST /journal-entries` - Create journal entry
- `GET /journal-entries` - List entries
- `PUT /journal-entries/:id/approve` - Approve entry
- `POST /chart-of-accounts` - Create account
- `GET /chart-of-accounts` - List accounts

### CRM Module (`/api/crm`)
- `POST /leads` - Create lead
- `GET /leads` - List leads
- `GET /leads/:id` - Get lead details
- `PUT /leads/:id` - Update lead
- `POST /leads/:id/activity` - Add activity
- `POST /sales-orders` - Create sales order
- `GET /sales-orders` - List sales orders
- `PUT /sales-orders/:id` - Update sales order
- `POST /leads/:leadId/convert-to-customer` - Convert lead to customer

## 🔑 User Roles & Permissions

| Role | Permissions |
|------|------------|
| **Admin** | Full access to all modules |
| **Manager** | HR, Inventory, some Accounting access |
| **Employee** | Own profile, attendance, leave requests |
| **Accountant** | Full Accounting module access |
| **Sales** | CRM, Sales Orders, Invoices |
| **Warehouse** | Inventory management and POs |

## 📁 Project Structure

```
erp-system/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   └── constants.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── rateLimiter.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Employee.js
│   │   ├── Attendance.js
│   │   ├── Leave.js
│   │   ├── Payroll.js
│   │   ├── Product.js
│   │   ├── Supplier.js
│   │   ├── PurchaseOrder.js
│   │   ├── Invoice.js
│   │   ├── JournalEntry.js
│   │   ├── ChartOfAccounts.js
│   │   ├── Customer.js
│   │   ├── Lead.js
│   │   └── SalesOrder.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── hrController.js
│   │   ├── inventoryController.js
│   │   ├── accountingController.js
│   │   └── crmController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hrRoutes.js
│   │   ├── inventoryRoutes.js
│   │   ├── accountingRoutes.js
│   │   └── crmRoutes.js
│   └── utils/
│       ├── logger.js
│       ├── auth.js
│       └── response.js
├── logs/
│   ├── app.log
│   ├── error.log
│   └── debug.log
├── server.js
├── package.json
├── .env.example
└── README.md
```

## 🔒 Security Features

- ✅ JWT-based authentication with expiration
- ✅ Password encryption using bcryptjs
- ✅ Rate limiting on sensitive endpoints
- ✅ Input validation and sanitization
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Role-based access control
- ✅ MongoDB connection pooling

## 📊 Database Models Included

- **User** - System users with roles and authentication
- **Employee** - HR employee profiles with salary and documents
- **Attendance** - Daily attendance tracking
- **Leave** - Leave requests and approvals
- **Payroll** - Salary calculations and payments
- **Product** - Inventory items with pricing
- **Supplier** - Vendor information
- **PurchaseOrder** - Supplier orders
- **Customer** - CRM customer records
- **Invoice** - Sales invoices and payments
- **JournalEntry** - Accounting journal entries
- **ChartOfAccounts** - GL account structure
- **Lead** - Sales leads and opportunities
- **SalesOrder** - Customer sales orders

## 🚀 Performance Optimization

- MongoDB connection pooling (min: 5, max: 10)
- Database indexes on frequently searched fields
- Pagination support for large datasets (default: 20 items/page)
- Response compression ready
- Async/await for non-blocking operations

## 📝 Sample API Requests

### Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "secure123",
    "phone": "9876543210",
    "department": "HR",
    "office": "Office1",
    "role": "admin"
  }'
```

### Create an Employee
```bash
curl -X POST http://localhost:5000/api/hr/employees \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "userId": "user_id",
    "employeeId": "EMP001",
    "position": "Manager",
    "dateOfJoining": "2024-01-15",
    "dateOfBirth": "1990-05-20",
    "salary": 50000
  }'
```

### Create a Product
```bash
curl -X POST http://localhost:5000/api/inventory/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "productCode": "PROD001",
    "productName": "Laptop",
    "category": "Electronics",
    "sku": "SKU-001",
    "costPrice": 30000,
    "sellingPrice": 50000
  }'
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or cloud instance is accessible
- Check `MONGODB_URI` in `.env`

### Port Already in Use
- Change `PORT` in `.env` to available port
- Or kill the process using port 5000

### JWT Token Expired
- Login again to get a new token
- Adjust `JWT_EXPIRE` in `.env` if needed

## 📞 Support & Contribution

For bugs, issues, or improvements, please refer to the project documentation.

## 📄 License

This project is provided for enterprise use.

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Status**: ✅ Production Ready
