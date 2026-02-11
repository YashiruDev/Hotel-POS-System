import React, { useState, Children } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheckIcon,
  LockIcon,
  UnlockIcon,
  HistoryIcon,
  SearchIcon,
  UserCogIcon,
  CheckCircleIcon,
  XCircleIcon } from
'lucide-react';
import {
  RoleConfig,
  AuditLogEntry,
  ModulePermission,
  StaffRole } from
'../types';
interface RoleManagementProps {
  roleConfigs: RoleConfig[];
  auditLogs: AuditLogEntry[];
  isDark: boolean;
  onUpdateRolePermissions: (
  roleId: string,
  permissions: ModulePermission[])
  => void;
}
const modules: {
  id: ModulePermission;
  label: string;
}[] = [
{
  id: 'dashboard',
  label: 'Dashboard'
},
{
  id: 'orders',
  label: 'Orders'
},
{
  id: 'kitchen',
  label: 'Kitchen (KOT)'
},
{
  id: 'menu',
  label: 'Menu Management'
},
{
  id: 'billing',
  label: 'Billing & Payments'
},
{
  id: 'reports',
  label: 'Reports & Analytics'
},
{
  id: 'staff',
  label: 'Staff Management'
},
{
  id: 'hrm',
  label: 'HR Management'
},
{
  id: 'settings',
  label: 'Settings'
},
{
  id: 'roles',
  label: 'Roles & Permissions'
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0
  }
};
export function RoleManagement({
  roleConfigs,
  auditLogs,
  isDark,
  onUpdateRolePermissions
}: RoleManagementProps) {
  const [activeTab, setActiveTab] = useState<'permissions' | 'audit'>(
    'permissions'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const filteredLogs = auditLogs.filter(
    (log) =>
    log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.target.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const togglePermission = (roleId: string, permission: ModulePermission) => {
    const role = roleConfigs.find((r) => r.id === roleId);
    if (!role) return;
    const newPermissions = role.permissions.includes(permission) ?
    role.permissions.filter((p) => p !== permission) :
    [...role.permissions, permission];
    onUpdateRolePermissions(roleId, newPermissions);
  };
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - new Date(date).getTime()) / 60000);
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff}m ago`;
    const hours = Math.floor(diff / 60);
    if (hours < 24) return `${hours}h ago`;
    return new Date(date).toLocaleDateString();
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="p-6 space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1
          className="text-2xl font-bold"
          style={{
            color: isDark ? '#f8fafc' : '#0f172a'
          }}>

          Role & Access Control
        </h1>

        <div
          className="flex items-center gap-2 p-1 rounded-xl"
          style={{
            background: isDark ? '#1e293b' : '#f1f5f9'
          }}>

          <button
            onClick={() => setActiveTab('permissions')}
            className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2`}
            style={{
              color:
              activeTab === 'permissions' ?
              isDark ?
              '#f8fafc' :
              '#0f172a' :
              isDark ?
              '#94a3b8' :
              '#64748b'
            }}>

            {activeTab === 'permissions' &&
            <motion.div
              layoutId="activeRoleTab"
              className="absolute inset-0 rounded-lg"
              style={{
                background: isDark ? '#334155' : '#ffffff'
              }}
              transition={{
                type: 'spring',
                damping: 30,
                stiffness: 400
              }} />

            }
            <ShieldCheckIcon className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Permissions</span>
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2`}
            style={{
              color:
              activeTab === 'audit' ?
              isDark ?
              '#f8fafc' :
              '#0f172a' :
              isDark ?
              '#94a3b8' :
              '#64748b'
            }}>

            {activeTab === 'audit' &&
            <motion.div
              layoutId="activeRoleTab"
              className="absolute inset-0 rounded-lg"
              style={{
                background: isDark ? '#334155' : '#ffffff'
              }}
              transition={{
                type: 'spring',
                damping: 30,
                stiffness: 400
              }} />

            }
            <HistoryIcon className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Audit Logs</span>
          </button>
        </div>
      </div>

      {/* PERMISSIONS MATRIX */}
      {activeTab === 'permissions' &&
      <motion.div
        key="permissions"
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        className="glass-card rounded-2xl overflow-hidden overflow-x-auto">

          <table className="w-full min-w-[800px]">
            <thead
            style={{
              background: isDark ? '#1e293b' : '#f8fafc'
            }}>

              <tr>
                <th
                className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider sticky left-0 z-10"
                style={{
                  color: isDark ? '#94a3b8' : '#64748b',
                  background: isDark ? '#1e293b' : '#f8fafc'
                }}>

                  Module / Feature
                </th>
                {roleConfigs.map((role) =>
              <th
                key={role.id}
                className="px-6 py-4 text-center text-xs font-medium uppercase tracking-wider"
                style={{
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                    <div className="flex flex-col items-center gap-1">
                      <span>{role.role}</span>
                      <span className="text-[10px] opacity-60 font-normal capitalize">
                        {role.description}
                      </span>
                    </div>
                  </th>
              )}
              </tr>
            </thead>
            <tbody
            className="divide-y"
            style={{
              borderColor: isDark ? '#334155' : '#e2e8f0'
            }}>

              {modules.map((module) =>
            <tr
              key={module.id}
              className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors">

                  <td
                className="px-6 py-4 whitespace-nowrap font-medium sticky left-0 z-10"
                style={{
                  color: isDark ? '#f8fafc' : '#0f172a',
                  background: isDark ? '#0f172a' : '#ffffff' // Match card bg
                }}>

                    {module.label}
                  </td>
                  {roleConfigs.map((role) => {
                const hasPermission = role.permissions.includes(module.id);
                const isAdmin = role.role === 'Admin'; // Admin always has access
                return (
                  <td
                    key={`${role.id}-${module.id}`}
                    className="px-6 py-4 text-center">

                        <button
                      onClick={() =>
                      !isAdmin && togglePermission(role.id, module.id)
                      }
                      disabled={isAdmin}
                      className={`p-2 rounded-lg transition-all ${hasPermission ? 'bg-emerald-500/20 text-emerald-500' : 'bg-slate-500/10 text-slate-400'} ${isAdmin ? 'cursor-not-allowed opacity-50' : 'hover:scale-110'}`}>

                          {hasPermission ?
                      <CheckCircleIcon className="w-5 h-5" /> :

                      <XCircleIcon className="w-5 h-5" />
                      }
                        </button>
                      </td>);

              })}
                </tr>
            )}
            </tbody>
          </table>
        </motion.div>
      }

      {/* AUDIT LOGS */}
      {activeTab === 'audit' &&
      <motion.div
        key="audit"
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        className="space-y-6">

          {/* Search */}
          <div className="relative">
            <SearchIcon
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
            style={{
              color: isDark ? '#64748b' : '#94a3b8'
            }} />

            <input
            type="text"
            placeholder="Search logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-3 rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            style={{
              background: isDark ? '#1e293b' : '#f1f5f9',
              color: isDark ? '#f8fafc' : '#0f172a',
              border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
            }} />

          </div>

          <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-3">

            {filteredLogs.map((log) =>
          <motion.div
            key={log.id}
            variants={itemVariants}
            className="glass-card rounded-xl p-4 flex items-center justify-between">

                <div className="flex items-center gap-4">
                  <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                style={{
                  background: isDark ? '#334155' : '#e2e8f0',
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}>

                    {log.userName.charAt(0)}
                  </div>
                  <div>
                    <p
                  className="font-medium"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                      <span className="font-bold">{log.userName}</span>{' '}
                      {log.action.toLowerCase()}{' '}
                      <span className="font-bold">{log.target}</span>
                    </p>
                    <p
                  className="text-sm"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                      {log.details}
                    </p>
                  </div>
                </div>
                <div
              className="text-sm font-medium"
              style={{
                color: isDark ? '#94a3b8' : '#64748b'
              }}>

                  {formatTime(log.timestamp)}
                </div>
              </motion.div>
          )}
          </motion.div>
        </motion.div>
      }
    </motion.div>);

}