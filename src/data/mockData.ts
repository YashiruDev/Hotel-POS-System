import {
  MenuItem,
  Order,
  Staff,
  DailyRevenue,
  Category,
  Employee,
  AttendanceRecord,
  PayrollRecord,
  KOT,
  KitchenSection,
  RoleConfig,
  AuditLogEntry } from
'../types';

export const categories: Category[] = [
'Starters',
'Main Course',
'Desserts',
'Drinks',
'Specials'];


export const menuItems: MenuItem[] = [
// Starters
{
  id: 'mi-1',
  name: 'Truffle Mushroom Soup',
  description: 'Creamy wild mushroom soup with truffle oil and herb croutons',
  price: 12.99,
  category: 'Starters',
  imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400',
  available: true
},
{
  id: 'mi-2',
  name: 'Prawn Cocktail',
  description: 'Classic tiger prawns with marie rose sauce and crisp lettuce',
  price: 16.99,
  category: 'Starters',
  imageUrl:
  'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400',
  available: true
},
{
  id: 'mi-3',
  name: 'Bruschetta Trio',
  description:
  'Tomato basil, olive tapenade, and ricotta honey on toasted ciabatta',
  price: 11.99,
  category: 'Starters',
  imageUrl:
  'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400',
  available: true
},
{
  id: 'mi-4',
  name: 'Caesar Salad',
  description: 'Romaine lettuce, parmesan, croutons with house-made dressing',
  price: 13.99,
  category: 'Starters',
  imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400',
  available: true
},
// Main Course
{
  id: 'mi-5',
  name: 'Grilled Ribeye Steak',
  description:
  '300g prime ribeye with herb butter, roasted vegetables and fries',
  price: 42.99,
  category: 'Main Course',
  imageUrl:
  'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400',
  available: true
},
{
  id: 'mi-6',
  name: 'Pan-Seared Salmon',
  description:
  'Atlantic salmon with lemon dill sauce, asparagus and mashed potatoes',
  price: 34.99,
  category: 'Main Course',
  imageUrl:
  'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
  available: true
},
{
  id: 'mi-7',
  name: 'Chicken Marsala',
  description: 'Tender chicken breast in marsala wine sauce with mushrooms',
  price: 28.99,
  category: 'Main Course',
  imageUrl:
  'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400',
  available: true
},
{
  id: 'mi-8',
  name: 'Lobster Linguine',
  description: 'Fresh lobster tail with linguine in garlic white wine sauce',
  price: 48.99,
  category: 'Main Course',
  imageUrl:
  'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400',
  available: true
},
{
  id: 'mi-9',
  name: 'Lamb Rack',
  description:
  'Herb-crusted lamb rack with mint jus and roasted root vegetables',
  price: 45.99,
  category: 'Main Course',
  imageUrl:
  'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=400',
  available: true
},
{
  id: 'mi-10',
  name: 'Vegetable Risotto',
  description: 'Creamy arborio rice with seasonal vegetables and parmesan',
  price: 24.99,
  category: 'Main Course',
  imageUrl:
  'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400',
  available: true
},
// Desserts
{
  id: 'mi-11',
  name: 'Chocolate Lava Cake',
  description: 'Warm chocolate cake with molten center and vanilla ice cream',
  price: 14.99,
  category: 'Desserts',
  imageUrl:
  'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400',
  available: true
},
{
  id: 'mi-12',
  name: 'Crème Brûlée',
  description: 'Classic vanilla custard with caramelized sugar crust',
  price: 12.99,
  category: 'Desserts',
  imageUrl:
  'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400',
  available: true
},
{
  id: 'mi-13',
  name: 'Tiramisu',
  description: 'Italian coffee-soaked ladyfingers with mascarpone cream',
  price: 13.99,
  category: 'Desserts',
  imageUrl:
  'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
  available: true
},
{
  id: 'mi-14',
  name: 'Fresh Berry Pavlova',
  description: 'Crisp meringue with whipped cream and seasonal berries',
  price: 11.99,
  category: 'Desserts',
  imageUrl:
  'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
  available: true
},
// Drinks
{
  id: 'mi-15',
  name: 'Signature Mojito',
  description: 'Fresh mint, lime, white rum and soda water',
  price: 14.99,
  category: 'Drinks',
  imageUrl: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400',
  available: true
},
{
  id: 'mi-16',
  name: 'Espresso Martini',
  description: 'Vodka, coffee liqueur and fresh espresso',
  price: 16.99,
  category: 'Drinks',
  imageUrl: 'https://images.unsplash.com/photo-1545438102-799c3991ffef?w=400',
  available: true
},
{
  id: 'mi-17',
  name: 'Fresh Orange Juice',
  description: 'Freshly squeezed orange juice',
  price: 6.99,
  category: 'Drinks',
  imageUrl:
  'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400',
  available: true
},
{
  id: 'mi-18',
  name: 'Sparkling Water',
  description: 'Premium sparkling mineral water',
  price: 4.99,
  category: 'Drinks',
  imageUrl:
  'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400',
  available: true
},
// Specials
{
  id: 'mi-19',
  name: "Chef's Tasting Menu",
  description: '5-course culinary journey with wine pairing option',
  price: 89.99,
  category: 'Specials',
  imageUrl:
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400',
  available: true
},
{
  id: 'mi-20',
  name: 'Wagyu Beef Burger',
  description: 'Premium wagyu patty with truffle aioli and aged cheddar',
  price: 32.99,
  category: 'Specials',
  imageUrl:
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
  available: true
},
{
  id: 'mi-21',
  name: 'Seafood Platter',
  description:
  'Oysters, prawns, crab, lobster tail with champagne mignonette',
  price: 75.99,
  category: 'Specials',
  imageUrl: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400',
  available: true
}];


const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

function hoursAgo(hours: number): Date {
  return new Date(now.getTime() - hours * 60 * 60 * 1000);
}

function minutesAgo(minutes: number): Date {
  return new Date(now.getTime() - minutes * 60 * 1000);
}

export const orders: Order[] = [
{
  id: 'ord-1',
  orderNumber: 1001,
  type: 'dine-in',
  tableNumber: 5,
  items: [
  { menuItem: menuItems[0], quantity: 2 },
  { menuItem: menuItems[4], quantity: 2 },
  { menuItem: menuItems[14], quantity: 2 }],

  status: 'served',
  subtotal: 137.94,
  tax: 24.83,
  serviceCharge: 13.79,
  discount: 0,
  total: 176.56,
  createdAt: hoursAgo(2),
  updatedAt: minutesAgo(45)
},
{
  id: 'ord-2',
  orderNumber: 1002,
  type: 'room-service',
  roomNumber: '405',
  items: [
  { menuItem: menuItems[5], quantity: 1 },
  { menuItem: menuItems[10], quantity: 1 },
  { menuItem: menuItems[16], quantity: 2 }],

  status: 'preparing',
  subtotal: 63.96,
  tax: 11.51,
  serviceCharge: 6.4,
  discount: 0,
  total: 81.87,
  createdAt: minutesAgo(25),
  updatedAt: minutesAgo(15)
},
{
  id: 'ord-3',
  orderNumber: 1003,
  type: 'dine-in',
  tableNumber: 12,
  items: [
  { menuItem: menuItems[2], quantity: 1 },
  { menuItem: menuItems[6], quantity: 2 },
  { menuItem: menuItems[11], quantity: 2 }],

  status: 'ready',
  subtotal: 95.95,
  tax: 17.27,
  serviceCharge: 9.6,
  discount: 10,
  total: 112.82,
  createdAt: minutesAgo(40),
  updatedAt: minutesAgo(5)
},
{
  id: 'ord-4',
  orderNumber: 1004,
  type: 'takeaway',
  items: [
  { menuItem: menuItems[19], quantity: 2 },
  { menuItem: menuItems[17], quantity: 2 }],

  status: 'pending',
  subtotal: 75.96,
  tax: 13.67,
  serviceCharge: 0,
  discount: 0,
  total: 89.63,
  createdAt: minutesAgo(8),
  updatedAt: minutesAgo(8)
},
{
  id: 'ord-5',
  orderNumber: 1005,
  type: 'room-service',
  roomNumber: '712',
  items: [
  { menuItem: menuItems[18], quantity: 2 },
  { menuItem: menuItems[15], quantity: 2 }],

  status: 'completed',
  subtotal: 213.96,
  tax: 38.51,
  serviceCharge: 21.4,
  discount: 20,
  total: 253.87,
  paymentMethod: 'card',
  createdAt: hoursAgo(4),
  updatedAt: hoursAgo(3)
},
{
  id: 'ord-6',
  orderNumber: 1006,
  type: 'dine-in',
  tableNumber: 3,
  items: [
  { menuItem: menuItems[1], quantity: 2 },
  { menuItem: menuItems[7], quantity: 2 },
  { menuItem: menuItems[12], quantity: 2 }],

  status: 'completed',
  subtotal: 159.94,
  tax: 28.79,
  serviceCharge: 15.99,
  discount: 0,
  total: 204.72,
  paymentMethod: 'cash',
  createdAt: hoursAgo(5),
  updatedAt: hoursAgo(4)
},
{
  id: 'ord-7',
  orderNumber: 1007,
  type: 'dine-in',
  tableNumber: 8,
  items: [
  { menuItem: menuItems[3], quantity: 1 },
  { menuItem: menuItems[8], quantity: 1 }],

  status: 'preparing',
  subtotal: 59.98,
  tax: 10.8,
  serviceCharge: 6.0,
  discount: 0,
  total: 76.78,
  createdAt: minutesAgo(18),
  updatedAt: minutesAgo(12)
},
{
  id: 'ord-8',
  orderNumber: 1008,
  type: 'takeaway',
  items: [
  { menuItem: menuItems[9], quantity: 1 },
  { menuItem: menuItems[13], quantity: 1 }],

  status: 'ready',
  subtotal: 36.98,
  tax: 6.66,
  serviceCharge: 0,
  discount: 0,
  total: 43.64,
  createdAt: minutesAgo(30),
  updatedAt: minutesAgo(3)
},
{
  id: 'ord-9',
  orderNumber: 1009,
  type: 'room-service',
  roomNumber: '301',
  items: [
  { menuItem: menuItems[4], quantity: 1 },
  { menuItem: menuItems[10], quantity: 1 },
  { menuItem: menuItems[16], quantity: 1 }],

  status: 'cancelled',
  subtotal: 64.97,
  tax: 11.69,
  serviceCharge: 6.5,
  discount: 0,
  total: 83.16,
  createdAt: hoursAgo(3),
  updatedAt: hoursAgo(2.5)
},
{
  id: 'ord-10',
  orderNumber: 1010,
  type: 'dine-in',
  tableNumber: 15,
  items: [
  { menuItem: menuItems[20], quantity: 1 },
  { menuItem: menuItems[15], quantity: 2 }],

  status: 'served',
  subtotal: 109.97,
  tax: 19.79,
  serviceCharge: 11.0,
  discount: 0,
  total: 140.76,
  createdAt: hoursAgo(1),
  updatedAt: minutesAgo(20)
},
{
  id: 'ord-11',
  orderNumber: 1011,
  type: 'dine-in',
  tableNumber: 7,
  items: [
  { menuItem: menuItems[0], quantity: 1 },
  { menuItem: menuItems[5], quantity: 1 },
  { menuItem: menuItems[11], quantity: 1 }],

  status: 'completed',
  subtotal: 60.97,
  tax: 10.97,
  serviceCharge: 6.1,
  discount: 5,
  total: 73.04,
  paymentMethod: 'digital-wallet',
  createdAt: hoursAgo(6),
  updatedAt: hoursAgo(5)
},
{
  id: 'ord-12',
  orderNumber: 1012,
  type: 'room-service',
  roomNumber: '520',
  items: [
  { menuItem: menuItems[2], quantity: 2 },
  { menuItem: menuItems[6], quantity: 1 }],

  status: 'pending',
  subtotal: 52.97,
  tax: 9.53,
  serviceCharge: 5.3,
  discount: 0,
  total: 67.8,
  createdAt: minutesAgo(5),
  updatedAt: minutesAgo(5)
},
{
  id: 'ord-13',
  orderNumber: 1013,
  type: 'takeaway',
  items: [
  { menuItem: menuItems[19], quantity: 1 },
  { menuItem: menuItems[14], quantity: 1 }],

  status: 'completed',
  subtotal: 47.98,
  tax: 8.64,
  serviceCharge: 0,
  discount: 0,
  total: 56.62,
  paymentMethod: 'card',
  createdAt: hoursAgo(7),
  updatedAt: hoursAgo(6.5)
},
{
  id: 'ord-14',
  orderNumber: 1014,
  type: 'dine-in',
  tableNumber: 10,
  items: [
  { menuItem: menuItems[1], quantity: 1 },
  { menuItem: menuItems[4], quantity: 1 },
  { menuItem: menuItems[10], quantity: 1 },
  { menuItem: menuItems[15], quantity: 2 }],

  status: 'preparing',
  subtotal: 108.95,
  tax: 19.61,
  serviceCharge: 10.9,
  discount: 0,
  total: 139.46,
  createdAt: minutesAgo(22),
  updatedAt: minutesAgo(10)
},
{
  id: 'ord-15',
  orderNumber: 1015,
  type: 'room-service',
  roomNumber: '808',
  items: [{ menuItem: menuItems[18], quantity: 1 }],
  status: 'served',
  subtotal: 89.99,
  tax: 16.2,
  serviceCharge: 9.0,
  discount: 0,
  total: 115.19,
  createdAt: hoursAgo(1.5),
  updatedAt: minutesAgo(35)
}];


export const staff: Staff[] = [
{
  id: 'staff-1',
  name: 'Alexandra Chen',
  role: 'Admin',
  isOnline: true,
  lastActive: now
},
{
  id: 'staff-2',
  name: 'Marcus Williams',
  role: 'Manager',
  isOnline: true,
  lastActive: minutesAgo(5)
},
{
  id: 'staff-3',
  name: 'Sofia Rodriguez',
  role: 'Cashier',
  isOnline: true,
  lastActive: minutesAgo(2)
},
{
  id: 'staff-4',
  name: 'James Thompson',
  role: 'Chef',
  isOnline: true,
  lastActive: minutesAgo(1)
},
{
  id: 'staff-5',
  name: 'Emily Parker',
  role: 'Server',
  isOnline: true,
  lastActive: minutesAgo(3)
},
{
  id: 'staff-6',
  name: 'David Kim',
  role: 'Chef',
  isOnline: false,
  lastActive: hoursAgo(4)
},
{
  id: 'staff-7',
  name: 'Isabella Martinez',
  role: 'Server',
  isOnline: true,
  lastActive: minutesAgo(8)
},
{
  id: 'staff-8',
  name: 'Michael Brown',
  role: 'Cashier',
  isOnline: false,
  lastActive: hoursAgo(6)
}];


export const dailyRevenue: DailyRevenue[] = [
{ date: 'Mon', revenue: 2450.8, orders: 32 },
{ date: 'Tue', revenue: 3120.5, orders: 41 },
{ date: 'Wed', revenue: 2890.25, orders: 38 },
{ date: 'Thu', revenue: 3450.9, orders: 45 },
{ date: 'Fri', revenue: 4200.6, orders: 52 },
{ date: 'Sat', revenue: 5100.4, orders: 68 },
{ date: 'Sun', revenue: 4650.3, orders: 58 }];


export const currentStaff = staff[0];

// HRM Mock Data
export const employees: Employee[] = [
{
  id: 'emp-1',
  name: 'Alexandra Chen',
  role: 'Admin',
  isOnline: true,
  lastActive: now,
  email: 'alex.chen@grandhotel.com',
  phone: '+1 (555) 123-4567',
  department: 'Management',
  joinDate: new Date('2020-03-15'),
  baseSalary: 6000,
  allowances: 500,
  deductions: 200,
  shift: 'morning',
  emergencyContact: 'David Chen (Husband) - +1 (555) 987-6543'
},
{
  id: 'emp-2',
  name: 'Marcus Williams',
  role: 'Manager',
  isOnline: true,
  lastActive: minutesAgo(5),
  email: 'marcus.w@grandhotel.com',
  phone: '+1 (555) 234-5678',
  department: 'Operations',
  joinDate: new Date('2021-06-01'),
  baseSalary: 4500,
  allowances: 300,
  deductions: 150,
  shift: 'afternoon',
  emergencyContact: 'Sarah Williams (Wife) - +1 (555) 876-5432'
},
{
  id: 'emp-3',
  name: 'Sofia Rodriguez',
  role: 'Cashier',
  isOnline: true,
  lastActive: minutesAgo(2),
  email: 'sofia.r@grandhotel.com',
  phone: '+1 (555) 345-6789',
  department: 'Finance',
  joinDate: new Date('2022-01-10'),
  baseSalary: 3000,
  allowances: 100,
  deductions: 100,
  shift: 'morning',
  emergencyContact: 'Maria Rodriguez (Mother) - +1 (555) 765-4321'
},
{
  id: 'emp-4',
  name: 'James Thompson',
  role: 'Chef',
  isOnline: true,
  lastActive: minutesAgo(1),
  email: 'james.t@grandhotel.com',
  phone: '+1 (555) 456-7890',
  department: 'Kitchen',
  joinDate: new Date('2019-11-20'),
  baseSalary: 5000,
  allowances: 400,
  deductions: 180,
  shift: 'afternoon',
  emergencyContact: 'Linda Thompson (Sister) - +1 (555) 654-3210'
},
{
  id: 'emp-5',
  name: 'Emily Parker',
  role: 'Server',
  isOnline: true,
  lastActive: minutesAgo(3),
  email: 'emily.p@grandhotel.com',
  phone: '+1 (555) 567-8901',
  department: 'Service',
  joinDate: new Date('2023-02-15'),
  baseSalary: 2500,
  allowances: 200, // Tips allowance
  deductions: 80,
  shift: 'night',
  emergencyContact: 'Robert Parker (Father) - +1 (555) 543-2109'
},
{
  id: 'emp-6',
  name: 'David Kim',
  role: 'Chef',
  isOnline: false,
  lastActive: hoursAgo(4),
  email: 'david.k@grandhotel.com',
  phone: '+1 (555) 678-9012',
  department: 'Kitchen',
  joinDate: new Date('2022-08-05'),
  baseSalary: 4800,
  allowances: 350,
  deductions: 160,
  shift: 'morning',
  emergencyContact: 'Jennifer Kim (Wife) - +1 (555) 432-1098'
},
{
  id: 'emp-7',
  name: 'Isabella Martinez',
  role: 'Server',
  isOnline: true,
  lastActive: minutesAgo(8),
  email: 'isabella.m@grandhotel.com',
  phone: '+1 (555) 789-0123',
  department: 'Service',
  joinDate: new Date('2023-05-20'),
  baseSalary: 2500,
  allowances: 200,
  deductions: 80,
  shift: 'afternoon',
  emergencyContact: 'Carlos Martinez (Brother) - +1 (555) 321-0987'
},
{
  id: 'emp-8',
  name: 'Michael Brown',
  role: 'Cashier',
  isOnline: false,
  lastActive: hoursAgo(6),
  email: 'michael.b@grandhotel.com',
  phone: '+1 (555) 890-1234',
  department: 'Finance',
  joinDate: new Date('2021-12-01'),
  baseSalary: 3100,
  allowances: 100,
  deductions: 100,
  shift: 'night',
  emergencyContact: 'Jessica Brown (Wife) - +1 (555) 210-9876'
},
{
  id: 'emp-9',
  name: 'Sarah Connor',
  role: 'HR',
  isOnline: true,
  lastActive: minutesAgo(10),
  email: 'sarah.c@grandhotel.com',
  phone: '+1 (555) 901-2345',
  department: 'Human Resources',
  joinDate: new Date('2020-01-10'),
  baseSalary: 4200,
  allowances: 250,
  deductions: 120,
  shift: 'morning',
  emergencyContact: 'John Connor (Son) - +1 (555) 109-8765'
},
{
  id: 'emp-10',
  name: 'Tom Holland',
  role: 'Waiter',
  isOnline: false,
  lastActive: hoursAgo(12),
  email: 'tom.h@grandhotel.com',
  phone: '+1 (555) 012-3456',
  department: 'Service',
  joinDate: new Date('2023-09-01'),
  baseSalary: 2200,
  allowances: 150,
  deductions: 50,
  shift: 'night',
  emergencyContact: 'Nikki Holland (Mother) - +1 (555) 098-7654'
}];


export const attendanceRecords: AttendanceRecord[] = employees.map((emp) => ({
  id: `att-${emp.id}`,
  employeeId: emp.id,
  date: new Date().toISOString().split('T')[0],
  status: Math.random() > 0.1 ? 'present' : 'absent',
  checkIn: '09:00',
  checkOut: '17:00',
  hoursWorked: 8
}));

export const payrollRecords: PayrollRecord[] = employees.map((emp) => ({
  id: `pay-${emp.id}`,
  employeeId: emp.id,
  month: '2023-10',
  baseSalary: emp.baseSalary,
  allowances: emp.allowances,
  deductions: emp.deductions,
  overtime: 0,
  netPay: emp.baseSalary + emp.allowances - emp.deductions,
  status: Math.random() > 0.5 ? 'paid' : 'pending'
}));

// Helper to generate KOTs from orders
export const generateKotsFromOrders = (orders: Order[]): KOT[] => {
  const kots: KOT[] = [];
  orders.forEach((order) => {
    // Group items by section
    const itemsBySection: Record<KitchenSection, typeof order.items> = {
      'main-kitchen': [],
      bar: [],
      desserts: []
    };

    order.items.forEach((item) => {
      if (item.menuItem.category === 'Drinks') {
        itemsBySection.bar.push(item);
      } else if (item.menuItem.category === 'Desserts') {
        itemsBySection.desserts.push(item);
      } else {
        itemsBySection['main-kitchen'].push(item);
      }
    });

    // Create KOTs for non-empty sections
    Object.entries(itemsBySection).forEach(([section, items]) => {
      if (items.length > 0) {
        let status: 'new' | 'in-progress' | 'prepared' = 'new';
        if (order.status === 'preparing') status = 'in-progress';
        if (
        order.status === 'ready' ||
        order.status === 'served' ||
        order.status === 'completed')

        status = 'prepared';

        // Only add if order is not cancelled
        if (order.status !== 'cancelled') {
          kots.push({
            id: `kot-${order.id}-${section}`,
            orderId: order.id,
            orderNumber: order.orderNumber,
            type: order.type,
            tableNumber: order.tableNumber,
            roomNumber: order.roomNumber,
            items: items,
            section: section as KitchenSection,
            status: status,
            createdAt: order.createdAt,
            preparedAt: status === 'prepared' ? order.updatedAt : undefined
          });
        }
      }
    });
  });
  return kots;
};

export const initialKots = generateKotsFromOrders(orders);

// Role Configurations
export const defaultRoleConfigs: RoleConfig[] = [
{
  id: 'role-admin',
  role: 'Admin',
  permissions: [
  'dashboard',
  'orders',
  'kitchen',
  'menu',
  'billing',
  'reports',
  'staff',
  'hrm',
  'settings',
  'roles'],

  description: 'Full system access',
  isSystem: true
},
{
  id: 'role-manager',
  role: 'Manager',
  permissions: [
  'dashboard',
  'orders',
  'kitchen',
  'menu',
  'billing',
  'reports',
  'staff',
  'hrm'],

  description: 'Manages operations and staff',
  isSystem: true
},
{
  id: 'role-cashier',
  role: 'Cashier',
  permissions: ['dashboard', 'orders', 'billing'],
  description: 'Handles payments and billing',
  isSystem: true
},
{
  id: 'role-chef',
  role: 'Chef',
  permissions: ['dashboard', 'kitchen'],
  description: 'Kitchen display access',
  isSystem: true
},
{
  id: 'role-server',
  role: 'Server',
  permissions: ['dashboard', 'orders'],
  description: 'Takes orders',
  isSystem: true
},
{
  id: 'role-waiter',
  role: 'Waiter',
  permissions: ['dashboard', 'orders'],
  description: 'Takes orders (Junior)',
  isSystem: true
},
{
  id: 'role-hr',
  role: 'HR',
  permissions: ['dashboard', 'staff', 'hrm'],
  description: 'Manages human resources',
  isSystem: true
}];


// Audit Logs
export const auditLogs: AuditLogEntry[] = [
{
  id: 'log-1',
  userId: 'emp-1',
  userName: 'Alexandra Chen',
  action: 'Created Order',
  target: 'Order #1016',
  timestamp: minutesAgo(5),
  details: 'Dine-in order for Table 5'
},
{
  id: 'log-2',
  userId: 'emp-2',
  userName: 'Marcus Williams',
  action: 'Updated Menu',
  target: 'Truffle Mushroom Soup',
  timestamp: minutesAgo(15),
  details: 'Price changed from $11.99 to $12.99'
},
{
  id: 'log-3',
  userId: 'emp-3',
  userName: 'Sofia Rodriguez',
  action: 'Processed Payment',
  target: 'Order #1003',
  timestamp: minutesAgo(25),
  details: 'Payment of $112.82 via Card'
},
{
  id: 'log-4',
  userId: 'emp-4',
  userName: 'James Thompson',
  action: 'Updated KOT',
  target: 'KOT #kot-ord-4',
  timestamp: minutesAgo(30),
  details: 'Marked as Prepared'
},
{
  id: 'log-5',
  userId: 'emp-9',
  userName: 'Sarah Connor',
  action: 'Added Employee',
  target: 'Tom Holland',
  timestamp: hoursAgo(2),
  details: 'Role: Waiter, Dept: Service'
},
{
  id: 'log-6',
  userId: 'emp-1',
  userName: 'Alexandra Chen',
  action: 'Updated Permissions',
  target: 'Chef Role',
  timestamp: hoursAgo(3),
  details: 'Added Dashboard access'
},
{
  id: 'log-7',
  userId: 'emp-5',
  userName: 'Emily Parker',
  action: 'Created Order',
  target: 'Order #1015',
  timestamp: hoursAgo(4),
  details: 'Room Service for Room 808'
},
{
  id: 'log-8',
  userId: 'emp-3',
  userName: 'Sofia Rodriguez',
  action: 'Processed Payment',
  target: 'Order #1011',
  timestamp: hoursAgo(5),
  details: 'Payment of $73.04 via Digital Wallet'
},
{
  id: 'log-9',
  userId: 'emp-2',
  userName: 'Marcus Williams',
  action: 'Generated Report',
  target: 'Daily Revenue',
  timestamp: hoursAgo(6),
  details: 'Exported PDF report'
},
{
  id: 'log-10',
  userId: 'emp-1',
  userName: 'Alexandra Chen',
  action: 'System Settings',
  target: 'Tax Rate',
  timestamp: hoursAgo(24),
  details: 'Updated tax rate to 18%'
}];