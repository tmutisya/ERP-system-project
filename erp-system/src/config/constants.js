module.exports = {
  // User Roles
  ROLES: {
    ADMIN: 'admin',
    MANAGER: 'manager',
    EMPLOYEE: 'employee',
    ACCOUNTANT: 'accountant',
    SALES: 'sales',
    WAREHOUSE: 'warehouse',
  },

  // Departments
  DEPARTMENTS: {
    HR: 'HR',
    SALES: 'Sales',
    OPERATIONS: 'Operations',
    FINANCE: 'Finance',
    IT: 'IT',
    WAREHOUSE: 'Warehouse',
  },

  // Attendance Status
  ATTENDANCE_STATUS: {
    PRESENT: 'present',
    ABSENT: 'absent',
    LATE: 'late',
    HALF_DAY: 'half_day',
  },

  // Leave Types
  LEAVE_TYPES: {
    CASUAL: 'Casual',
    SICK: 'Sick',
    MATERNITY: 'Maternity',
    PATERNITY: 'Paternity',
    ANNUAL: 'Annual',
    UNPAID: 'Unpaid',
  },

  // Inventory Status
  INVENTORY_STATUS: {
    IN_STOCK: 'in_stock',
    LOW_STOCK: 'low_stock',
    OUT_OF_STOCK: 'out_of_stock',
  },

  // Order Status
  ORDER_STATUS: {
    PENDING: 'pending',
    PROCESSING: 'processing',
    SHIPPED: 'shipped',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled',
  },

  // Invoice Status
  INVOICE_STATUS: {
    DRAFT: 'draft',
    SENT: 'sent',
    PARTIAL: 'partial',
    PAID: 'paid',
    OVERDUE: 'overdue',
  },

  // Lead Status
  LEAD_STATUS: {
    NEW: 'new',
    CONTACTED: 'contacted',
    QUALIFIED: 'qualified',
    PROPOSAL_SENT: 'proposal_sent',
    NEGOTIATION: 'negotiation',
    WON: 'won',
    LOST: 'lost',
  },

  // Pagination
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,

  // Modules
  MODULES: {
    HR: 'hr',
    INVENTORY: 'inventory',
    ACCOUNTING: 'accounting',
    CRM: 'crm',
  },

  // Offices
  OFFICES: ['Office1', 'Office2', 'Office3'],

  // Response Messages
  MESSAGES: {
    SUCCESS: 'Operation successful',
    ERROR: 'An error occurred',
    UNAUTHORIZED: 'Unauthorized access',
    FORBIDDEN: 'Access forbidden',
    NOT_FOUND: 'Resource not found',
    INVALID_INPUT: 'Invalid input provided',
    DUPLICATE_ENTRY: 'Entry already exists',
  },
};
