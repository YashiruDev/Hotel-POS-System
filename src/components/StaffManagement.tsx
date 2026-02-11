import React, { useState, Children } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Employee, StaffRole } from '../types';
import { PlusIcon, PencilIcon, TrashIcon, XIcon, CheckIcon } from 'lucide-react';
interface StaffManagementProps {
  staff: Employee[];
  isDark: boolean;
  onAddStaff: (staff: Omit<Employee, 'id'>) => void;
  onUpdateStaff: (id: string, updates: Partial<Employee>) => void;
  onDeleteStaff: (id: string) => void;
}
const roleColors: Record<StaffRole, string> = {
  Admin: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Manager: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Cashier: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Chef: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Server: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
  HR: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  Waiter: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
};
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
export function StaffManagement({
  staff,
  isDark,
  onAddStaff,
  onUpdateStaff,
  onDeleteStaff
}: StaffManagementProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Employee | null>(null);
  const [formData, setFormData] = useState<Partial<Employee>>({});
  const formatLastActive = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return new Date(date).toLocaleDateString();
  };
  const onlineCount = staff.filter((s) => s.isOnline).length;
  const handleOpenModal = (employee?: Employee) => {
    if (employee) {
      setEditingStaff(employee);
      setFormData(employee);
    } else {
      setEditingStaff(null);
      setFormData({
        name: '',
        role: 'Server',
        email: '',
        phone: '',
        department: 'Service',
        shift: 'morning'
      });
    }
    setIsModalOpen(true);
  };
  const handleSubmit = () => {
    if (editingStaff) {
      onUpdateStaff(editingStaff.id, formData);
    } else {
      onAddStaff({
        ...formData,
        isOnline: false,
        lastActive: new Date(),
        joinDate: new Date(),
        baseSalary: 3000,
        allowances: 0,
        deductions: 0,
        emergencyContact: ''
      } as Employee);
    }
    setIsModalOpen(false);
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
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{
              color: isDark ? '#f8fafc' : '#0f172a'
            }}>

            Staff Management
          </h1>
          <p
            style={{
              color: isDark ? '#94a3b8' : '#64748b'
            }}>

            {onlineCount} of {staff.length} staff members online
          </p>
        </div>
        <motion.button
          whileTap={{
            scale: 0.97
          }}
          onClick={() => handleOpenModal()}
          className="px-4 py-2.5 rounded-xl font-semibold flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white">

          <PlusIcon className="w-5 h-5" />
          Add Staff
        </motion.button>
      </div>

      {/* Staff Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">

        {staff.map((member) =>
        <motion.div
          key={member.id}
          variants={itemVariants}
          className="glass-card rounded-2xl p-5 group relative">

            <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
              onClick={() => handleOpenModal(member)}
              className="p-1.5 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500/20">

                <PencilIcon className="w-4 h-4" />
              </button>
              <button
              onClick={() => onDeleteStaff(member.id)}
              className="p-1.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20">

                <TrashIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className="relative">
                <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-lg font-bold"
                style={{
                  background: isDark ? '#334155' : '#e2e8f0',
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}>

                  {member.name.
                split(' ').
                map((n) => n[0]).
                join('')}
                </div>
                <div
                className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 ${member.isOnline ? 'bg-emerald-500' : 'bg-slate-500'}`}
                style={{
                  borderColor: isDark ? '#0f172a' : '#ffffff'
                }} />

              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3
                className="font-semibold truncate"
                style={{
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}>

                  {member.name}
                </h3>
                <span
                className={`inline-flex px-2 py-0.5 rounded-md text-xs font-medium border mt-1 ${roleColors[member.role]}`}>

                  {member.role}
                </span>
              </div>
            </div>

            <div
            className="mt-4 pt-4 border-t flex items-center justify-between"
            style={{
              borderColor: isDark ? '#334155' : '#e2e8f0'
            }}>

              <span
              className="text-sm"
              style={{
                color: isDark ? '#64748b' : '#94a3b8'
              }}>

                {member.isOnline ? 'Active now' : 'Last active'}
              </span>
              <span
              className="text-sm font-medium"
              style={{
                color: isDark ? '#94a3b8' : '#64748b'
              }}>

                {formatLastActive(member.lastActive)}
              </span>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen &&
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
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}>

            <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{
              opacity: 0,
              scale: 0.95
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl p-6"
            style={{
              background: isDark ? '#0f172a' : '#ffffff'
            }}>

              <div className="flex items-center justify-between mb-6">
                <h2
                className="text-xl font-bold"
                style={{
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}>

                  {editingStaff ? 'Edit Staff' : 'Add New Staff'}
                </h2>
                <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl transition-colors"
                style={{
                  background: isDark ? '#1e293b' : '#f1f5f9',
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                  <XIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                  className="block text-sm font-medium mb-2"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Name
                  </label>
                  <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value
                  })
                  }
                  className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9',
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }} />

                </div>

                <div>
                  <label
                  className="block text-sm font-medium mb-2"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Role
                  </label>
                  <select
                  value={formData.role}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    role: e.target.value as StaffRole
                  })
                  }
                  className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9',
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    {Object.keys(roleColors).map((role) =>
                  <option key={role} value={role}>
                        {role}
                      </option>
                  )}
                  </select>
                </div>

                <div>
                  <label
                  className="block text-sm font-medium mb-2"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Email
                  </label>
                  <input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value
                  })
                  }
                  className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9',
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }} />

                </div>

                <div>
                  <label
                  className="block text-sm font-medium mb-2"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Department
                  </label>
                  <input
                  type="text"
                  value={formData.department || ''}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    department: e.target.value
                  })
                  }
                  className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9',
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }} />

                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 rounded-xl font-medium"
                style={{
                  background: isDark ? '#1e293b' : '#f1f5f9',
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                  Cancel
                </button>
                <button
                onClick={handleSubmit}
                className="flex-1 py-3 rounded-xl font-semibold bg-amber-500 text-white">

                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </motion.div>);

}