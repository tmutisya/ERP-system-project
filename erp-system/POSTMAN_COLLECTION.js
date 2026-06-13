/**
 * POSTMAN Collection - ERP System API Endpoints
 * Import this into Postman to test all API endpoints
 * 
 * Steps to use:
 * 1. Copy the JSON object below
 * 2. In Postman: File > Import > Paste Raw Text
 * 3. Select the collection and import
 * 4. Update {{base_url}} to http://localhost:5000
 * 5. Login to get {{token}} and set it in Variables
 */

{
  "info": {
    "name": "ERP System Multi-Module API",
    "description": "Complete API Collection for HR, Inventory, Accounting, and CRM modules",
    "version": "1.0.0"
  },
  "variable": [
    {
      "key": "base_url",
      "value": "http://localhost:5000",
      "type": "string"
    },
    {
      "key": "token",
      "value": "",
      "type": "string"
    }
  ],
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register User",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/auth/register",
            "body": {
              "mode": "raw",
              "raw": "{\"firstName\":\"John\",\"lastName\":\"Doe\",\"email\":\"john@erp.com\",\"password\":\"pass123\",\"phone\":\"9876543210\",\"department\":\"HR\",\"office\":\"Office1\",\"role\":\"employee\"}"
            }
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/auth/login",
            "body": {
              "mode": "raw",
              "raw": "{\"email\":\"john@erp.com\",\"password\":\"pass123\"}"
            }
          }
        },
        {
          "name": "Get Profile",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/auth/profile",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ]
          }
        }
      ]
    },
    {
      "name": "HR Module",
      "item": [
        {
          "name": "Create Employee",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/hr/employees",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"userId\":\"user_id\",\"employeeId\":\"EMP001\",\"position\":\"Manager\",\"dateOfJoining\":\"2024-01-15\",\"dateOfBirth\":\"1990-05-20\",\"salary\":50000}"
            }
          }
        },
        {
          "name": "List Employees",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/hr/employees?page=1&limit=20",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ]
          }
        },
        {
          "name": "Mark Attendance",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/hr/attendance",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"userId\":\"user_id\",\"date\":\"2024-01-15\",\"status\":\"present\",\"office\":\"Office1\"}"
            }
          }
        },
        {
          "name": "Request Leave",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/hr/leaves",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"userId\":\"user_id\",\"leaveType\":\"Casual\",\"startDate\":\"2024-02-01\",\"endDate\":\"2024-02-05\",\"reason\":\"Personal Reason\"}"
            }
          }
        },
        {
          "name": "Generate Payroll",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/hr/payroll/generate",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"employeeId\":\"emp_id\",\"month\":\"January\",\"year\":2024,\"baseSalary\":50000,\"allowances\":{\"hra\":5000},\"deductions\":{\"pf\":2000},\"workingDays\":22,\"presentDays\":20}"
            }
          }
        }
      ]
    },
    {
      "name": "Inventory Module",
      "item": [
        {
          "name": "Create Product",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/inventory/products",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"productCode\":\"PROD001\",\"productName\":\"Laptop\",\"category\":\"Electronics\",\"sku\":\"SKU-001\",\"costPrice\":30000,\"sellingPrice\":50000}"
            }
          }
        },
        {
          "name": "List Products",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/inventory/products",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ]
          }
        },
        {
          "name": "Create Supplier",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/inventory/suppliers",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"supplierCode\":\"SUP001\",\"supplierName\":\"Tech Supplies Inc\",\"contactPerson\":\"John\",\"email\":\"john@tech.com\",\"phone\":\"9876543210\"}"
            }
          }
        },
        {
          "name": "Create Purchase Order",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/inventory/purchase-orders",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"poNumber\":\"PO001\",\"supplier\":\"supplier_id\",\"items\":[{\"product\":\"product_id\",\"quantity\":10,\"unitPrice\":5000}]}"
            }
          }
        }
      ]
    },
    {
      "name": "Accounting Module",
      "item": [
        {
          "name": "Create Customer",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/accounting/customers",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"customerCode\":\"CUST001\",\"customerName\":\"ABC Corp\",\"contactPerson\":\"John\",\"email\":\"john@abc.com\",\"phone\":\"9876543210\",\"creditLimit\":500000}"
            }
          }
        },
        {
          "name": "Create Invoice",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/accounting/invoices",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"invoiceNumber\":\"INV001\",\"customer\":\"customer_id\",\"items\":[{\"product\":\"product_id\",\"quantity\":5,\"unitPrice\":10000}]}"
            }
          }
        },
        {
          "name": "List Invoices",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/accounting/invoices",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ]
          }
        }
      ]
    },
    {
      "name": "CRM Module",
      "item": [
        {
          "name": "Create Lead",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/crm/leads",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"leadCode\":\"LEAD001\",\"companyName\":\"Tech Startup\",\"contactPerson\":\"Jane\",\"email\":\"jane@startup.com\",\"phone\":\"9876543210\"}"
            }
          }
        },
        {
          "name": "List Leads",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/api/crm/leads",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ]
          }
        },
        {
          "name": "Create Sales Order",
          "request": {
            "method": "POST",
            "url": "{{base_url}}/api/crm/sales-orders",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"orderNumber\":\"SO001\",\"customer\":\"customer_id\",\"items\":[{\"product\":\"product_id\",\"quantity\":3,\"unitPrice\":15000}]}"
            }
          }
        }
      ]
    }
  ]
}

/**
 * How to use in Postman:
 * 
 * 1. First, register/login to get a token
 * 2. Copy the token from login response
 * 3. In Postman, go to Variables tab and paste token in {{token}}
 * 4. Now all requests will use the token automatically
 */
