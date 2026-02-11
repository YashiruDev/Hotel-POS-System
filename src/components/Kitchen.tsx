import React, { useState, Children } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChefHatIcon,
  ClockIcon,
  CheckCircleIcon,
  PlayCircleIcon,
  UtensilsCrossedIcon,
  BedDoubleIcon,
  PackageIcon } from
'lucide-react';
import { KOT, KOTStatus, KitchenSection } from '../types';
interface KitchenProps {
  kotItems: KOT[];
  isDark: boolean;
  onUpdateKotStatus: (kotId: string, status: KOTStatus) => void;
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
const statusColors: Record<KOTStatus, string> = {
  new: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'in-progress': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  prepared: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
};
const sectionColors: Record<KitchenSection, string> = {
  'main-kitchen': 'text-orange-400',
  bar: 'text-blue-400',
  desserts: 'text-pink-400'
};
const typeIcons: Record<string, React.ElementType> = {
  'dine-in': UtensilsCrossedIcon,
  'room-service': BedDoubleIcon,
  takeaway: PackageIcon
};
export function Kitchen({ kotItems, isDark, onUpdateKotStatus }: KitchenProps) {
  const [activeSection, setActiveSection] = useState<KitchenSection | 'all'>(
    'all'
  );
  const filteredKots = kotItems.
  filter((kot) =>
  activeSection === 'all' ? true : kot.section === activeSection
  ).
  sort((a, b) => {
    // Sort by status (new first) then time
    const statusOrder = {
      new: 0,
      'in-progress': 1,
      prepared: 2
    };
    if (statusOrder[a.status] !== statusOrder[b.status]) {
      return statusOrder[a.status] - statusOrder[b.status];
    }
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });
  const stats = {
    total: kotItems.length,
    new: kotItems.filter((k) => k.status === 'new').length,
    inProgress: kotItems.filter((k) => k.status === 'in-progress').length,
    prepared: kotItems.filter((k) => k.status === 'prepared').length
  };
  const formatTimeAgo = (date: Date) => {
    const diff = Math.floor(
      (new Date().getTime() - new Date(date).getTime()) / 60000
    );
    if (diff < 1) return 'Just now';
    return `${diff}m ago`;
  };
  const isLate = (date: Date) => {
    const diff = (new Date().getTime() - new Date(date).getTime()) / 60000;
    return diff > 15;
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

      {/* Header & Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{
              color: isDark ? '#f8fafc' : '#0f172a'
            }}>

            Kitchen Display System
          </h1>
          <div className="flex gap-4 mt-2 text-sm">
            <span className="text-amber-400">New: {stats.new}</span>
            <span className="text-blue-400">
              In Progress: {stats.inProgress}
            </span>
            <span className="text-emerald-400">Prepared: {stats.prepared}</span>
          </div>
        </div>
      </div>

      {/* Section Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {['all', 'main-kitchen', 'bar', 'desserts'].map((section) =>
        <button
          key={section}
          onClick={() => setActiveSection(section as any)}
          className={`relative px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors`}
          style={{
            color:
            activeSection === section ?
            isDark ?
            '#fbbf24' :
            '#d97706' :
            isDark ?
            '#94a3b8' :
            '#64748b'
          }}>

            {activeSection === section &&
          <motion.div
            layoutId="activeKitchenSection"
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
            <span className="relative z-10 capitalize">
              {section.replace('-', ' ')}
            </span>
            <span
            className="relative z-10 ml-2 px-2 py-0.5 rounded-md text-xs"
            style={{
              background: isDark ? '#334155' : '#e2e8f0',
              color: isDark ? '#94a3b8' : '#64748b'
            }}>

              {section === 'all' ?
            kotItems.length :
            kotItems.filter((k) => k.section === section).length}
            </span>
          </button>
        )}
      </div>

      {/* KOT Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

        {filteredKots.map((kot) => {
          const TypeIcon = typeIcons[kot.type];
          const late = kot.status !== 'prepared' && isLate(kot.createdAt);
          return (
            <motion.div
              key={kot.id}
              variants={itemVariants}
              className={`glass-card rounded-2xl p-5 relative overflow-hidden ${late ? 'ring-2 ring-red-500/50' : ''}`}>

              {/* Pulse for new orders */}
              {kot.status === 'new' &&
              <motion.div
                animate={{
                  opacity: [0.2, 0.5, 0.2]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity
                }}
                className="absolute inset-0 bg-amber-500/5 pointer-events-none" />

              }

              {/* Header */}
              <div className="flex items-start justify-between mb-4 relative z-10">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-lg font-bold"
                      style={{
                        color: isDark ? '#f8fafc' : '#0f172a'
                      }}>

                      #{kot.orderNumber}
                    </span>
                    <span
                      className={`text-xs font-medium capitalize ${sectionColors[kot.section]}`}>

                      {kot.section.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <TypeIcon
                      className="w-4 h-4"
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }} />

                    <span
                      className="text-sm"
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }}>

                      {kot.tableNumber ?
                      `Table ${kot.tableNumber}` :
                      kot.roomNumber ?
                      `Room ${kot.roomNumber}` :
                      'Takeaway'}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColors[kot.status]}`}>

                    {kot.status === 'in-progress' ?
                    'Cooking' :
                    kot.status.toUpperCase()}
                  </span>
                  <div
                    className={`flex items-center gap-1 text-xs font-medium ${late ? 'text-red-400' : 'text-slate-500'}`}>

                    <ClockIcon className="w-3 h-3" />
                    {formatTimeAgo(kot.createdAt)}
                  </div>
                </div>
              </div>

              {/* Items List */}
              <div
                className="space-y-2 mb-4 relative z-10 max-h-[200px] overflow-y-auto"
                style={{
                  scrollbarWidth: 'thin',
                  scrollbarColor: isDark ?
                  '#334155 transparent' :
                  '#cbd5e1 transparent'
                }}>

                {kot.items.map((item, idx) =>
                <div
                  key={idx}
                  className="flex justify-between items-start p-2 rounded-lg"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9'
                  }}>

                    <div className="flex gap-3">
                      <span
                      className="font-bold w-6"
                      style={{
                        color: isDark ? '#f8fafc' : '#0f172a'
                      }}>

                        {item.quantity}x
                      </span>
                      <div>
                        <span
                        className="block font-medium"
                        style={{
                          color: isDark ? '#f8fafc' : '#0f172a'
                        }}>

                          {item.menuItem.name}
                        </span>
                        {item.specialInstructions &&
                      <span className="text-xs text-amber-500 italic">
                            Note: {item.specialInstructions}
                          </span>
                      }
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div
                className="pt-4 border-t flex gap-2 relative z-10"
                style={{
                  borderColor: isDark ? '#334155' : '#e2e8f0'
                }}>

                {kot.status === 'new' &&
                <motion.button
                  whileTap={{
                    scale: 0.97
                  }}
                  onClick={() => onUpdateKotStatus(kot.id, 'in-progress')}
                  className="flex-1 py-2 rounded-xl font-semibold bg-blue-500 text-white flex items-center justify-center gap-2">

                    <PlayCircleIcon className="w-4 h-4" />
                    Start Cooking
                  </motion.button>
                }
                {kot.status === 'in-progress' &&
                <motion.button
                  whileTap={{
                    scale: 0.97
                  }}
                  onClick={() => onUpdateKotStatus(kot.id, 'prepared')}
                  className="flex-1 py-2 rounded-xl font-semibold bg-emerald-500 text-white flex items-center justify-center gap-2">

                    <CheckCircleIcon className="w-4 h-4" />
                    Mark Prepared
                  </motion.button>
                }
                {kot.status === 'prepared' &&
                <div className="w-full text-center text-sm text-emerald-500 font-medium py-2">
                    Order Ready for Pickup
                  </div>
                }
              </div>
            </motion.div>);

        })}
      </motion.div>
    </motion.div>);

}