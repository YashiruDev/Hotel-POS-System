import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Orders } from './components/Orders';
import { OrderModal } from './components/OrderModal';
import { MenuManagement } from './components/MenuManagement';
import { Billing } from './components/Billing';
import { ReceiptPreview } from './components/ReceiptPreview';
import { Reports } from './components/Reports';
import { StaffManagement } from './components/StaffManagement';
import { Settings } from './components/Settings';
import { Kitchen } from './components/Kitchen';
import { HRM } from './components/HRM';
import { RoleManagement } from './components/RoleManagement';
import { NotificationToast, Notification } from './components/NotificationToast';
import {
  menuItems as initialMenuItems,
  orders as initialOrders,
  staff,
  dailyRevenue,
  currentStaff,
  employees as initialEmployees,
  attendanceRecords as initialAttendance,
  payrollRecords as initialPayroll,
  initialKots,
  generateKotsFromOrders,
  defaultRoleConfigs,
  auditLogs as initialAuditLogs } from
'./data/mockData';
import {
  ViewType,
  Order,
  MenuItem,
  OrderStatus,
  PaymentMethod,
  OrderType,
  OrderItem,
  HotelSettings,
  KOT,
  KOTStatus,
  Employee,
  AttendanceRecord,
  PayrollRecord,
  RoleConfig,
  AuditLogEntry,
  ModulePermission } from
'./types';
export function App() {
  const { isDark, toggleTheme } = useTheme();
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenuItems);
  const [kotItems, setKotItems] = useState<KOT[]>(initialKots);
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [attendance, setAttendance] =
  useState<AttendanceRecord[]>(initialAttendance);
  const [payroll, setPayroll] = useState<PayrollRecord[]>(initialPayroll);
  const [roleConfigs, setRoleConfigs] =
  useState<RoleConfig[]>(defaultRoleConfigs);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(initialAuditLogs);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [settings, setSettings] = useState<HotelSettings>({
    hotelName: 'Grand Hotel',
    tagline: 'Luxury Dining Experience',
    taxRate: 18,
    serviceChargeRate: 10
  });
  // Generate unique ID
  const generateId = () =>
  `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  // Add notification
  const addNotification = useCallback(
    (type: 'new-order' | 'order-ready', orderNumber: number) => {
      const notification: Notification = {
        id: generateId(),
        type,
        orderNumber,
        message:
        type === 'new-order' ?
        'New order received' :
        'Order is ready for pickup'
      };
      setNotifications((prev) => [...prev, notification]);
      // Auto-dismiss after 4 seconds
      setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== notification.id));
      }, 4000);
    },
    []
  );
  // Add Audit Log
  const addAuditLog = (action: string, target: string, details?: string) => {
    const newLog: AuditLogEntry = {
      id: generateId(),
      userId: currentStaff.id,
      userName: currentStaff.name,
      action,
      target,
      timestamp: new Date(),
      details
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };
  // Dismiss notification
  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };
  // Simulate periodic notifications
  useEffect(() => {
    const interval = setInterval(() => {
      const randomOrder = orders[Math.floor(Math.random() * orders.length)];
      if (randomOrder) {
        const type = Math.random() > 0.5 ? 'new-order' : 'order-ready';
        addNotification(
          type,
          randomOrder.orderNumber + Math.floor(Math.random() * 10)
        );
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [orders, addNotification]);
  // Order handlers
  const handleCreateOrder = (orderData: {
    type: OrderType;
    tableNumber?: number;
    roomNumber?: string;
    items: OrderItem[];
  }) => {
    const subtotal = orderData.items.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0
    );
    const tax = subtotal * (settings.taxRate / 100);
    const serviceCharge =
    orderData.type !== 'takeaway' ?
    subtotal * (settings.serviceChargeRate / 100) :
    0;
    const total = subtotal + tax + serviceCharge;
    const newOrder: Order = {
      id: generateId(),
      orderNumber: Math.max(...orders.map((o) => o.orderNumber)) + 1,
      type: orderData.type,
      tableNumber: orderData.tableNumber,
      roomNumber: orderData.roomNumber,
      items: orderData.items,
      status: 'pending',
      subtotal,
      tax,
      serviceCharge,
      discount: 0,
      total,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setOrders((prev) => [newOrder, ...prev]);
    // Generate KOTs
    const newKots = generateKotsFromOrders([newOrder]);
    setKotItems((prev) => [...prev, ...newKots]);
    addNotification('new-order', newOrder.orderNumber);
    addAuditLog(
      'Created Order',
      `Order #${newOrder.orderNumber}`,
      `${orderData.items.length} items`
    );
  };
  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
    prev.map((order) =>
    order.id === orderId ?
    {
      ...order,
      status,
      updatedAt: new Date()
    } :
    order
    )
    );
    const order = orders.find((o) => o.id === orderId);
    if (order) {
      if (status === 'ready') {
        addNotification('order-ready', order.orderNumber);
      }
      addAuditLog(
        'Updated Order Status',
        `Order #${order.orderNumber}`,
        `Status changed to ${status}`
      );
    }
  };
  const handleProcessPayment = (
  orderId: string,
  paymentMethod: PaymentMethod) =>
  {
    setOrders((prev) =>
    prev.map((order) =>
    order.id === orderId ?
    {
      ...order,
      status: 'completed' as OrderStatus,
      paymentMethod,
      updatedAt: new Date()
    } :
    order
    )
    );
    const order = orders.find((o) => o.id === orderId);
    if (order) {
      addAuditLog(
        'Processed Payment',
        `Order #${order.orderNumber}`,
        `Paid via ${paymentMethod}`
      );
    }
  };
  // Menu handlers
  const handleAddMenuItem = (item: Omit<MenuItem, 'id'>) => {
    const newItem: MenuItem = {
      ...item,
      id: generateId()
    };
    setMenuItems((prev) => [...prev, newItem]);
    addAuditLog('Added Menu Item', item.name);
  };
  const handleUpdateMenuItem = (id: string, updates: Partial<MenuItem>) => {
    setMenuItems((prev) =>
    prev.map((item) =>
    item.id === id ?
    {
      ...item,
      ...updates
    } :
    item
    )
    );
    const item = menuItems.find((i) => i.id === id);
    if (item) {
      addAuditLog('Updated Menu Item', item.name);
    }
  };
  const handleDeleteMenuItem = (id: string) => {
    const item = menuItems.find((i) => i.id === id);
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
    if (item) {
      addAuditLog('Deleted Menu Item', item.name);
    }
  };
  // Kitchen handlers
  const handleUpdateKotStatus = (kotId: string, status: KOTStatus) => {
    setKotItems((prev) =>
    prev.map((kot) =>
    kot.id === kotId ?
    {
      ...kot,
      status
    } :
    kot
    )
    );
    addAuditLog(
      'Updated KOT',
      `KOT #${kotId.split('-')[1]}`,
      `Status: ${status}`
    );
  };
  // HRM Handlers
  const handleAddEmployee = (emp: Omit<Employee, 'id'>) => {
    setEmployees((prev) => [
    ...prev,
    {
      ...emp,
      id: generateId()
    }]
    );
    addAuditLog('Added Employee', emp.name, `Role: ${emp.role}`);
  };
  const handleUpdateEmployee = (id: string, updates: Partial<Employee>) => {
    setEmployees((prev) =>
    prev.map((e) =>
    e.id === id ?
    {
      ...e,
      ...updates
    } :
    e
    )
    );
    const emp = employees.find((e) => e.id === id);
    if (emp) {
      addAuditLog('Updated Employee', emp.name);
    }
  };
  const handleDeleteEmployee = (id: string) => {
    const emp = employees.find((e) => e.id === id);
    setEmployees((prev) => prev.filter((e) => e.id !== id));
    if (emp) {
      addAuditLog('Deleted Employee', emp.name);
    }
  };
  const handleMarkAttendance = (
  empId: string,
  status: 'present' | 'absent' | 'late' | 'leave') =>
  {
    setAttendance((prev) => {
      const existing = prev.find((a) => a.employeeId === empId);
      if (existing) {
        return prev.map((a) =>
        a.employeeId === empId ?
        {
          ...a,
          status
        } :
        a
        );
      }
      return [
      ...prev,
      {
        id: generateId(),
        employeeId: empId,
        date: new Date().toISOString().split('T')[0],
        status
      }];

    });
    const emp = employees.find((e) => e.id === empId);
    if (emp) {
      addAuditLog('Marked Attendance', emp.name, `Status: ${status}`);
    }
  };
  const handleProcessPayroll = (payrollId: string) => {
    setPayroll((prev) =>
    prev.map((p) =>
    p.id === payrollId ?
    {
      ...p,
      status: 'paid'
    } :
    p
    )
    );
    addAuditLog('Processed Payroll', `Payroll #${payrollId}`);
  };
  // Role Management Handlers
  const handleUpdateRolePermissions = (
  roleId: string,
  permissions: ModulePermission[]) =>
  {
    setRoleConfigs((prev) =>
    prev.map((r) =>
    r.id === roleId ?
    {
      ...r,
      permissions
    } :
    r
    )
    );
    const role = roleConfigs.find((r) => r.id === roleId);
    if (role) {
      addAuditLog('Updated Permissions', `${role.role} Role`);
    }
  };
  // Render active view
  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard
            orders={orders}
            menuItems={menuItems}
            currentStaff={currentStaff}
            isDark={isDark}
            onViewChange={setActiveView}
            onNewOrder={() => setIsOrderModalOpen(true)} />);


      case 'orders':
        return (
          <Orders
            orders={orders}
            isDark={isDark}
            onNewOrder={() => setIsOrderModalOpen(true)}
            onUpdateOrderStatus={handleUpdateOrderStatus} />);


      case 'kitchen':
        return (
          <Kitchen
            kotItems={kotItems}
            isDark={isDark}
            onUpdateKotStatus={handleUpdateKotStatus} />);


      case 'menu':
        return (
          <MenuManagement
            menuItems={menuItems}
            isDark={isDark}
            onAddItem={handleAddMenuItem}
            onUpdateItem={handleUpdateMenuItem}
            onDeleteItem={handleDeleteMenuItem} />);


      case 'billing':
        return (
          <Billing
            orders={orders}
            isDark={isDark}
            taxRate={settings.taxRate}
            serviceChargeRate={settings.serviceChargeRate}
            onProcessPayment={handleProcessPayment}
            onShowReceipt={setReceiptOrder} />);


      case 'reports':
        return (
          <Reports
            orders={orders}
            dailyRevenue={dailyRevenue}
            menuItems={menuItems}
            isDark={isDark} />);


      case 'staff':
        return (
          <StaffManagement
            staff={employees}
            isDark={isDark}
            onAddStaff={handleAddEmployee}
            onUpdateStaff={handleUpdateEmployee}
            onDeleteStaff={handleDeleteEmployee} />);


      case 'hrm':
        return (
          <HRM
            employees={employees}
            attendance={attendance}
            payroll={payroll}
            isDark={isDark}
            onAddEmployee={handleAddEmployee}
            onUpdateEmployee={handleUpdateEmployee}
            onDeleteEmployee={handleDeleteEmployee}
            onMarkAttendance={handleMarkAttendance}
            onProcessPayroll={handleProcessPayroll} />);


      case 'roles':
        return (
          <RoleManagement
            roleConfigs={roleConfigs}
            auditLogs={auditLogs}
            isDark={isDark}
            onUpdateRolePermissions={handleUpdateRolePermissions} />);


      case 'settings':
        return (
          <Settings
            settings={settings}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onUpdateSettings={setSettings} />);


      default:
        return null;
    }
  };
  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{
        background: isDark ? '#0f172a' : '#f8fafc'
      }}>

      {/* Sidebar */}
      <Sidebar
        activeView={activeView}
        onViewChange={setActiveView}
        currentStaff={currentStaff}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        roleConfigs={roleConfigs} />


      {/* Main Content */}
      <main className="flex-1 ml-0 md:ml-[280px] overflow-y-auto">
        <AnimatePresence mode="wait">{renderView()}</AnimatePresence>
      </main>

      {/* Order Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        menuItems={menuItems}
        isDark={isDark}
        onCreateOrder={handleCreateOrder} />


      {/* Receipt Preview */}
      <ReceiptPreview
        isOpen={!!receiptOrder}
        onClose={() => setReceiptOrder(null)}
        order={receiptOrder}
        settings={settings}
        isDark={isDark} />


      {/* Notifications */}
      <NotificationToast
        notifications={notifications}
        onDismiss={dismissNotification} />

    </div>);

}