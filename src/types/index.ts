export type OrderType = 'dine-in' | 'room-service' | 'takeaway';

export type OrderStatus =
'pending' |
'preparing' |
'ready' |
'served' |
'completed' |
'cancelled';

export type PaymentMethod = 'cash' | 'card' | 'digital-wallet';

export type Category =
'Starters' |
'Main Course' |
'Desserts' |
'Drinks' |
'Specials';

export type StaffRole =
'Admin' |
'Manager' |
'Cashier' |
'Chef' |
'Server' |
'HR' |
'Waiter';

export type KitchenSection = 'main-kitchen' | 'bar' | 'desserts';

export type KOTStatus = 'new' | 'in-progress' | 'prepared';

export type ModulePermission =
'dashboard' |
'orders' |
'kitchen' |
'menu' |
'billing' |
'reports' |
'staff' |
'hrm' |
'settings' |
'roles';

export interface RoleConfig {
  id: string;
  role: StaffRole;
  permissions: ModulePermission[];
  description: string;
  isSystem: boolean;
}

export interface AuditLogEntry {
  id: string;
  userId: string;
  userName: string;
  action: string;
  target: string;
  timestamp: Date;
  details?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
  available: boolean;
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

export interface Order {
  id: string;
  orderNumber: number;
  type: OrderType;
  tableNumber?: number;
  roomNumber?: string;
  items: OrderItem[];
  status: OrderStatus;
  subtotal: number;
  tax: number;
  serviceCharge: number;
  discount: number;
  total: number;
  paymentMethod?: PaymentMethod;
  createdAt: Date;
  updatedAt: Date;
}

export interface Staff {
  id: string;
  name: string;
  role: StaffRole;
  avatar?: string;
  isOnline: boolean;
  lastActive: Date;
}

export interface Employee extends Staff {
  email: string;
  phone: string;
  department: string;
  joinDate: Date;
  baseSalary: number;
  allowances: number;
  deductions: number;
  shift: 'morning' | 'afternoon' | 'night';
  emergencyContact: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string; // YYYY-MM-DD
  status: 'present' | 'absent' | 'late' | 'leave';
  checkIn?: string;
  checkOut?: string;
  hoursWorked?: number;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  month: string; // YYYY-MM
  baseSalary: number;
  allowances: number;
  deductions: number;
  overtime: number;
  netPay: number;
  status: 'pending' | 'processed' | 'paid';
}

export interface KOT {
  id: string;
  orderId: string;
  orderNumber: number;
  type: OrderType;
  tableNumber?: number;
  roomNumber?: string;
  items: OrderItem[];
  section: KitchenSection;
  status: KOTStatus;
  createdAt: Date;
  preparedAt?: Date;
  assignedChef?: string;
}

export interface DailyRevenue {
  date: string;
  revenue: number;
  orders: number;
}

export interface HotelSettings {
  hotelName: string;
  tagline: string;
  taxRate: number;
  serviceChargeRate: number;
}

export type ViewType =
'dashboard' |
'orders' |
'menu' |
'billing' |
'reports' |
'staff' |
'settings' |
'kitchen' |
'hrm' |
'roles';