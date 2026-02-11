import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboardIcon,
  ClipboardListIcon,
  UtensilsIcon,
  ReceiptIcon,
  BarChart3Icon,
  UsersIcon,
  SettingsIcon,
  CrownIcon,
  SunIcon,
  MoonIcon,
  MenuIcon,
  XIcon,
  ChefHatIcon,
  BadgeCheckIcon,
  ShieldCheckIcon } from
'lucide-react';
import {
  ViewType,
  Staff,
  StaffRole,
  RoleConfig,
  ModulePermission } from
'../types';
interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  currentStaff: Staff;
  isDark: boolean;
  onToggleTheme: () => void;
  roleConfigs: RoleConfig[];
}
const navItems: {
  id: ViewType;
  label: string;
  icon: React.ElementType;
  permission: ModulePermission;
}[] = [
{
  id: 'dashboard',
  label: 'Dashboard',
  icon: LayoutDashboardIcon,
  permission: 'dashboard'
},
{
  id: 'orders',
  label: 'Orders',
  icon: ClipboardListIcon,
  permission: 'orders'
},
{
  id: 'kitchen',
  label: 'Kitchen (KOT)',
  icon: ChefHatIcon,
  permission: 'kitchen'
},
{
  id: 'menu',
  label: 'Menu',
  icon: UtensilsIcon,
  permission: 'menu'
},
{
  id: 'billing',
  label: 'Billing',
  icon: ReceiptIcon,
  permission: 'billing'
},
{
  id: 'reports',
  label: 'Reports',
  icon: BarChart3Icon,
  permission: 'reports'
},
{
  id: 'staff',
  label: 'Staff',
  icon: UsersIcon,
  permission: 'staff'
},
{
  id: 'hrm',
  label: 'HR Management',
  icon: BadgeCheckIcon,
  permission: 'hrm'
},
{
  id: 'roles',
  label: 'Roles & Access',
  icon: ShieldCheckIcon,
  permission: 'roles'
},
{
  id: 'settings',
  label: 'Settings',
  icon: SettingsIcon,
  permission: 'settings'
}];

const roleColors: Record<StaffRole, string> = {
  Admin: 'bg-purple-500/20 text-purple-400',
  Manager: 'bg-blue-500/20 text-blue-400',
  Cashier: 'bg-emerald-500/20 text-emerald-400',
  Chef: 'bg-orange-500/20 text-orange-400',
  Server: 'bg-teal-500/20 text-teal-400',
  HR: 'bg-pink-500/20 text-pink-400',
  Waiter: 'bg-cyan-500/20 text-cyan-400'
};
export function Sidebar({
  activeView,
  onViewChange,
  currentStaff,
  isDark,
  onToggleTheme,
  roleConfigs
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  // Filter nav items based on permissions
  const currentRoleConfig = roleConfigs.find(
    (r) => r.role === currentStaff.role
  );
  const allowedNavItems = navItems.filter((item) =>
  currentRoleConfig?.permissions.includes(item.permission)
  );
  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="fixed top-4 left-4 z-50 p-2 rounded-xl glass-card md:hidden"
        aria-label="Toggle menu">

        {isCollapsed ?
        <XIcon className="w-5 h-5" /> :

        <MenuIcon className="w-5 h-5" />
        }
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isCollapsed ? 0 : 0,
          width: isCollapsed ? 280 : 280
        }}
        className={`fixed left-0 top-0 h-full z-40 flex flex-col
          bg-slate-900 dark:bg-slate-900 border-r border-slate-800 dark:border-slate-800
          ${isCollapsed ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          transition-transform md:transition-none w-[280px]`}
        style={{
          background: isDark ? '#0f172a' : '#ffffff',
          borderColor: isDark ? '#1e293b' : '#e2e8f0'
        }}>

        {/* Logo */}
        <div
          className="p-6 border-b"
          style={{
            borderColor: isDark ? '#1e293b' : '#e2e8f0'
          }}>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600">
              <CrownIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1
                className="text-lg font-bold"
                style={{
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}>

                Grand Hotel
              </h1>
              <p
                className="text-xs"
                style={{
                  color: isDark ? '#64748b' : '#64748b'
                }}>

                Point of Sale
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-1">
            {allowedNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onViewChange(item.id);
                      setIsCollapsed(false);
                    }}
                    className={`relative w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors
                      ${isActive ? '' : 'hover:bg-slate-800/50 dark:hover:bg-slate-800/50'}`}
                    style={{
                      color: isActive ?
                      isDark ?
                      '#fbbf24' :
                      '#d97706' :
                      isDark ?
                      '#94a3b8' :
                      '#64748b'
                    }}>

                    {isActive &&
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background: isDark ?
                        'rgba(251, 191, 36, 0.1)' :
                        'rgba(217, 119, 6, 0.1)'
                      }}
                      transition={{
                        type: 'spring',
                        damping: 30,
                        stiffness: 400
                      }} />

                    }
                    <Icon className="w-5 h-5 relative z-10" />
                    <span className="font-medium relative z-10">
                      {item.label}
                    </span>
                  </button>
                </li>);

            })}
          </ul>
        </nav>

        {/* Theme toggle */}
        <div
          className="p-4 border-t"
          style={{
            borderColor: isDark ? '#1e293b' : '#e2e8f0'
          }}>

          <button
            onClick={onToggleTheme}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl transition-colors"
            style={{
              background: isDark ? '#1e293b' : '#f1f5f9',
              color: isDark ? '#94a3b8' : '#64748b'
            }}>

            <span className="text-sm font-medium">
              {isDark ? 'Dark Mode' : 'Light Mode'}
            </span>
            <motion.div
              initial={false}
              animate={{
                rotate: isDark ? 0 : 180
              }}
              transition={{
                duration: 0.3
              }}>

              {isDark ?
              <MoonIcon className="w-5 h-5 text-amber-400" /> :

              <SunIcon className="w-5 h-5 text-amber-500" />
              }
            </motion.div>
          </button>
        </div>

        {/* Staff info */}
        <div
          className="p-4 border-t"
          style={{
            borderColor: isDark ? '#1e293b' : '#e2e8f0'
          }}>

          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-semibold"
              style={{
                background: isDark ? '#334155' : '#e2e8f0',
                color: isDark ? '#f8fafc' : '#0f172a'
              }}>

              {currentStaff.name.
              split(' ').
              map((n) => n[0]).
              join('')}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className="text-sm font-medium truncate"
                style={{
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}>

                {currentStaff.name}
              </p>
              <span
                className={`inline-block px-2 py-0.5 rounded-md text-xs font-medium ${roleColors[currentStaff.role]}`}>

                {currentStaff.role}
              </span>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
        </div>
      </motion.aside>

      {/* Mobile overlay */}
      {isCollapsed &&
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        onClick={() => setIsCollapsed(false)}
        className="fixed inset-0 bg-black/50 z-30 md:hidden" />

      }
    </>);

}