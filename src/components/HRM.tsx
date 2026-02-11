import React, { useState, Children } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UsersIcon,
  CalendarIcon,
  DollarSignIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
  PencilIcon,
  CheckIcon,
  XIcon,
  FileTextIcon,
  PhoneIcon,
  MailIcon,
  BriefcaseIcon,
  ClockIcon } from
'lucide-react';
import { Employee, AttendanceRecord, PayrollRecord, StaffRole } from '../types';
interface HRMProps {
  employees: Employee[];
  attendance: AttendanceRecord[];
  payroll: PayrollRecord[];
  isDark: boolean;
  onAddEmployee: (emp: Omit<Employee, 'id'>) => void;
  onUpdateEmployee: (id: string, emp: Partial<Employee>) => void;
  onDeleteEmployee: (id: string) => void;
  onMarkAttendance: (
  empId: string,
  status: 'present' | 'absent' | 'late' | 'leave')
  => void;
  onProcessPayroll: (payrollId: string) => void;
}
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
const roleColors: Record<StaffRole, string> = {
  Admin: 'bg-purple-500/20 text-purple-400',
  Manager: 'bg-blue-500/20 text-blue-400',
  Cashier: 'bg-emerald-500/20 text-emerald-400',
  Chef: 'bg-orange-500/20 text-orange-400',
  Server: 'bg-teal-500/20 text-teal-400',
  HR: 'bg-pink-500/20 text-pink-400',
  Waiter: 'bg-cyan-500/20 text-cyan-400'
};
export function HRM({
  employees,
  attendance,
  payroll,
  isDark,
  onAddEmployee,
  onUpdateEmployee,
  onDeleteEmployee,
  onMarkAttendance,
  onProcessPayroll
}: HRMProps) {
  const [activeTab, setActiveTab] = useState<
    'employees' | 'attendance' | 'payroll'>(
    'employees');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [salarySlipOpen, setSalarySlipOpen] = useState<PayrollRecord | null>(
    null
  );
  // Filtered employees
  const filteredEmployees = employees.filter(
    (e) =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.role.toLowerCase().includes(searchQuery.toLowerCase())
  );
  // Mock form state for adding/editing
  const [formData, setFormData] = useState<Partial<Employee>>({});
  const handleOpenModal = (emp?: Employee) => {
    if (emp) {
      setFormData(emp);
    } else {
      setFormData({
        name: '',
        role: 'Server',
        department: '',
        email: '',
        phone: '',
        baseSalary: 0,
        shift: 'morning'
      });
    }
    setIsModalOpen(true);
  };
  const handleSaveEmployee = () => {
    if (formData.id) {
      onUpdateEmployee(formData.id, formData);
    } else {
      onAddEmployee({
        ...formData,
        isOnline: false,
        lastActive: new Date(),
        joinDate: new Date(),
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1
          className="text-2xl font-bold"
          style={{
            color: isDark ? '#f8fafc' : '#0f172a'
          }}>

          HR Management
        </h1>

        {/* Tabs */}
        <div
          className="flex items-center gap-2 p-1 rounded-xl"
          style={{
            background: isDark ? '#1e293b' : '#f1f5f9'
          }}>

          {[
          {
            id: 'employees',
            label: 'Employees',
            icon: UsersIcon
          },
          {
            id: 'attendance',
            label: 'Attendance',
            icon: CalendarIcon
          },
          {
            id: 'payroll',
            label: 'Payroll',
            icon: DollarSignIcon
          }].
          map((tab) =>
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2`}
            style={{
              color:
              activeTab === tab.id ?
              isDark ?
              '#f8fafc' :
              '#0f172a' :
              isDark ?
              '#94a3b8' :
              '#64748b'
            }}>

              {activeTab === tab.id &&
            <motion.div
              layoutId="activeHrmTab"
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
              <tab.icon className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          )}
        </div>
      </div>

      {/* EMPLOYEES TAB */}
      {activeTab === 'employees' &&
      <motion.div
        key="employees"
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

          <div className="flex justify-between items-center">
            <div className="relative">
              <SearchIcon
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
              style={{
                color: isDark ? '#64748b' : '#94a3b8'
              }} />

              <input
              type="text"
              placeholder="Search employees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 rounded-xl w-64 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              style={{
                background: isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? '#f8fafc' : '#0f172a',
                border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
              }} />

            </div>
            <motion.button
            whileTap={{
              scale: 0.97
            }}
            onClick={() => handleOpenModal()}
            className="px-4 py-2.5 rounded-xl font-semibold flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white">

              <PlusIcon className="w-5 h-5" />
              Add Employee
            </motion.button>
          </div>

          <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

            {filteredEmployees.map((emp) =>
          <motion.div
            key={emp.id}
            variants={itemVariants}
            className="glass-card rounded-2xl p-5 cursor-pointer hover:ring-2 hover:ring-amber-500/30 transition-all"
            onClick={() => setSelectedEmployee(emp)}>

                <div className="flex items-start gap-4">
                  <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold"
                style={{
                  background: isDark ? '#334155' : '#e2e8f0',
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}>

                    {emp.name.
                split(' ').
                map((n) => n[0]).
                join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                  className="font-semibold truncate"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                      {emp.name}
                    </h3>
                    <div className="flex gap-2 mt-1">
                      <span
                    className={`px-2 py-0.5 rounded-md text-xs font-medium ${roleColors[emp.role]}`}>

                        {emp.role}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-500/20 text-slate-400">
                        {emp.department}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-sm">
                  <div
                className="flex items-center gap-2"
                style={{
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                    <MailIcon className="w-4 h-4" />
                    {emp.email}
                  </div>
                  <div
                className="flex items-center gap-2"
                style={{
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                    <PhoneIcon className="w-4 h-4" />
                    {emp.phone}
                  </div>
                </div>
              </motion.div>
          )}
          </motion.div>
        </motion.div>
      }

      {/* ATTENDANCE TAB */}
      {activeTab === 'attendance' &&
      <motion.div
        key="attendance"
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        className="glass-card rounded-2xl overflow-hidden">

          <div
          className="p-6 border-b"
          style={{
            borderColor: isDark ? '#334155' : '#e2e8f0'
          }}>

            <div className="flex justify-between items-center">
              <h2
              className="text-lg font-semibold"
              style={{
                color: isDark ? '#f8fafc' : '#0f172a'
              }}>

                Today's Attendance
              </h2>
              <div
              className="text-sm font-medium"
              style={{
                color: isDark ? '#94a3b8' : '#64748b'
              }}>

                {new Date().toLocaleDateString()}
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead
              style={{
                background: isDark ? '#1e293b' : '#f8fafc'
              }}>

                <tr>
                  <th
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    Employee
                  </th>
                  <th
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    Role
                  </th>
                  <th
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    Status
                  </th>
                  <th
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    Check In
                  </th>
                  <th
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    Actions
                  </th>
                </tr>
              </thead>
              <tbody
              className="divide-y"
              style={{
                borderColor: isDark ? '#334155' : '#e2e8f0'
              }}>

                {employees.map((emp) => {
                const record = attendance.find((a) => a.employeeId === emp.id);
                const status = record?.status || 'absent';
                return (
                  <tr key={emp.id}>
                      <td
                      className="px-6 py-4 whitespace-nowrap font-medium"
                      style={{
                        color: isDark ? '#f8fafc' : '#0f172a'
                      }}>

                        {emp.name}
                      </td>
                      <td
                      className="px-6 py-4 whitespace-nowrap text-sm"
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }}>

                        {emp.role}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                        className={`px-2 py-1 rounded-full text-xs font-medium capitalize
                          ${status === 'present' ? 'bg-green-500/20 text-green-400' : status === 'absent' ? 'bg-red-500/20 text-red-400' : status === 'late' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'}`}>

                          {status}
                        </span>
                      </td>
                      <td
                      className="px-6 py-4 whitespace-nowrap text-sm"
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }}>

                        {record?.checkIn || '--:--'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                        <button
                        onClick={() => onMarkAttendance(emp.id, 'present')}
                        className="p-1 rounded hover:bg-green-500/20 text-green-400">

                          <CheckIcon className="w-4 h-4" />
                        </button>
                        <button
                        onClick={() => onMarkAttendance(emp.id, 'absent')}
                        className="p-1 rounded hover:bg-red-500/20 text-red-400">

                          <XIcon className="w-4 h-4" />
                        </button>
                        <button
                        onClick={() => onMarkAttendance(emp.id, 'late')}
                        className="p-1 rounded hover:bg-amber-500/20 text-amber-400">

                          <ClockIcon className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>);

              })}
              </tbody>
            </table>
          </div>
        </motion.div>
      }

      {/* PAYROLL TAB */}
      {activeTab === 'payroll' &&
      <motion.div
        key="payroll"
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        className="glass-card rounded-2xl overflow-hidden">

          <div
          className="p-6 border-b"
          style={{
            borderColor: isDark ? '#334155' : '#e2e8f0'
          }}>

            <h2
            className="text-lg font-semibold"
            style={{
              color: isDark ? '#f8fafc' : '#0f172a'
            }}>

              Payroll for October 2023
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead
              style={{
                background: isDark ? '#1e293b' : '#f8fafc'
              }}>

                <tr>
                  <th
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    Employee
                  </th>
                  <th
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    Base Salary
                  </th>
                  <th
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    Net Pay
                  </th>
                  <th
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    Status
                  </th>
                  <th
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    Actions
                  </th>
                </tr>
              </thead>
              <tbody
              className="divide-y"
              style={{
                borderColor: isDark ? '#334155' : '#e2e8f0'
              }}>

                {payroll.map((record) => {
                const emp = employees.find((e) => e.id === record.employeeId);
                return (
                  <tr key={record.id}>
                      <td
                      className="px-6 py-4 whitespace-nowrap font-medium"
                      style={{
                        color: isDark ? '#f8fafc' : '#0f172a'
                      }}>

                        {emp?.name}
                      </td>
                      <td
                      className="px-6 py-4 whitespace-nowrap text-sm"
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }}>

                        ${record.baseSalary}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-bold text-amber-500">
                        ${record.netPay}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                        className={`px-2 py-1 rounded-full text-xs font-medium capitalize
                          ${record.status === 'paid' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'}`}>

                          {record.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                        {record.status === 'pending' &&
                      <button
                        onClick={() => onProcessPayroll(record.id)}
                        className="px-3 py-1 rounded-lg bg-blue-500 text-white text-xs font-medium">

                            Process
                          </button>
                      }
                        <button
                        onClick={() => setSalarySlipOpen(record)}
                        className="px-3 py-1 rounded-lg border border-slate-500 text-slate-400 text-xs font-medium hover:bg-slate-800">

                          View Slip
                        </button>
                      </td>
                    </tr>);

              })}
              </tbody>
            </table>
          </div>
        </motion.div>
      }

      {/* Add/Edit Employee Modal */}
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
            className="w-full max-w-lg rounded-2xl p-6"
            style={{
              background: isDark ? '#0f172a' : '#ffffff'
            }}>

              <h2
              className="text-xl font-bold mb-4"
              style={{
                color: isDark ? '#f8fafc' : '#0f172a'
              }}>

                {formData.id ? 'Edit Employee' : 'Add Employee'}
              </h2>
              <div className="space-y-4">
                <input
                type="text"
                placeholder="Full Name"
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

                <div className="grid grid-cols-2 gap-4">
                  <input
                  type="email"
                  placeholder="Email"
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

                  <input
                  type="text"
                  placeholder="Phone"
                  value={formData.phone || ''}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: e.target.value
                  })
                  }
                  className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9',
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }} />

                </div>
                <div className="grid grid-cols-2 gap-4">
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
                  <input
                  type="number"
                  placeholder="Base Salary"
                  value={formData.baseSalary || ''}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    baseSalary: Number(e.target.value)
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
                onClick={handleSaveEmployee}
                className="flex-1 py-3 rounded-xl font-semibold bg-amber-500 text-white">

                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>

      {/* Salary Slip Modal */}
      <AnimatePresence>
        {salarySlipOpen &&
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
          onClick={() => setSalarySlipOpen(null)}>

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
            className="w-full max-w-md rounded-2xl overflow-hidden bg-white text-slate-900">

              <div className="p-6 border-b border-dashed border-slate-300 text-center">
                <h2 className="text-xl font-bold">Grand Hotel</h2>
                <p className="text-sm text-slate-500">
                  Salary Slip - {salarySlipOpen.month}
                </p>
              </div>
              <div className="p-6 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Employee</span>
                  <span className="font-medium">
                    {
                  employees.find((e) => e.id === salarySlipOpen.employeeId)?.
                  name
                  }
                  </span>
                </div>
                <div className="border-t border-slate-100 my-2" />
                <div className="flex justify-between">
                  <span>Base Salary</span>
                  <span>${salarySlipOpen.baseSalary}</span>
                </div>
                <div className="flex justify-between">
                  <span>Allowances</span>
                  <span>+${salarySlipOpen.allowances}</span>
                </div>
                <div className="flex justify-between text-red-500">
                  <span>Deductions</span>
                  <span>-${salarySlipOpen.deductions}</span>
                </div>
                <div className="border-t border-slate-300 pt-2 flex justify-between font-bold text-lg">
                  <span>Net Pay</span>
                  <span>${salarySlipOpen.netPay}</span>
                </div>
              </div>
              <div className="p-4 bg-slate-50 text-center text-xs text-slate-400">
                Generated automatically by Grand Hotel POS
              </div>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </motion.div>);

}