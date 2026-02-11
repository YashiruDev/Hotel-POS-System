import React, { useState, Children } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SearchIcon,
  FilterIcon,
  PlusIcon,
  UtensilsCrossedIcon,
  BedDoubleIcon,
  PackageIcon,
  ClockIcon,
  XIcon,
  ChevronRightIcon } from
'lucide-react';
import { Order, OrderStatus } from '../types';
interface OrdersProps {
  orders: Order[];
  isDark: boolean;
  onNewOrder: () => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
}
const statusColors: Record<OrderStatus, string> = {
  pending: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  preparing: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  ready: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  served: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
  completed: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30'
};
const typeIcons: Record<string, React.ElementType> = {
  'dine-in': UtensilsCrossedIcon,
  'room-service': BedDoubleIcon,
  takeaway: PackageIcon
};
const tabs = [
{
  id: 'all',
  label: 'All'
},
{
  id: 'active',
  label: 'Active'
},
{
  id: 'completed',
  label: 'Completed'
},
{
  id: 'cancelled',
  label: 'Cancelled'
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
export function Orders({
  orders,
  isDark,
  onNewOrder,
  onUpdateOrderStatus
}: OrdersProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const filteredOrders = orders.
  filter((order) => {
    const matchesSearch =
    order.orderNumber.toString().includes(searchQuery) ||
    order.items.some((i) =>
    i.menuItem.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'active')
    return (
      matchesSearch &&
      ['pending', 'preparing', 'ready', 'served'].includes(order.status));

    if (activeTab === 'completed')
    return matchesSearch && order.status === 'completed';
    if (activeTab === 'cancelled')
    return matchesSearch && order.status === 'cancelled';
    return matchesSearch;
  }).
  sort(
    (a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const getTabCount = (tabId: string) => {
    if (tabId === 'all') return orders.length;
    if (tabId === 'active')
    return orders.filter((o) =>
    ['pending', 'preparing', 'ready', 'served'].includes(o.status)
    ).length;
    if (tabId === 'completed')
    return orders.filter((o) => o.status === 'completed').length;
    if (tabId === 'cancelled')
    return orders.filter((o) => o.status === 'cancelled').length;
    return 0;
  };
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };
  const getNextStatus = (currentStatus: OrderStatus): OrderStatus | null => {
    const flow: Record<OrderStatus, OrderStatus | null> = {
      pending: 'preparing',
      preparing: 'ready',
      ready: 'served',
      served: 'completed',
      completed: null,
      cancelled: null
    };
    return flow[currentStatus];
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

          Orders
        </h1>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <SearchIcon
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
              style={{
                color: isDark ? '#64748b' : '#94a3b8'
              }} />

            <input
              type="text"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 rounded-xl w-64 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              style={{
                background: isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? '#f8fafc' : '#0f172a',
                border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
              }} />

          </div>

          {/* Filter button */}
          <button
            className="p-2.5 rounded-xl transition-colors"
            style={{
              background: isDark ? '#1e293b' : '#f1f5f9',
              color: isDark ? '#94a3b8' : '#64748b'
            }}>

            <FilterIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {tabs.map((tab) =>
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`relative px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab.id ? '' : 'hover:bg-slate-800/50'}`}
          style={{
            color:
            activeTab === tab.id ?
            isDark ?
            '#fbbf24' :
            '#d97706' :
            isDark ?
            '#94a3b8' :
            '#64748b'
          }}>

            {activeTab === tab.id &&
          <motion.div
            layoutId="activeOrderTab"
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
            <span className="relative z-10">{tab.label}</span>
            <span
            className="relative z-10 ml-2 px-2 py-0.5 rounded-md text-xs"
            style={{
              background: isDark ? '#334155' : '#e2e8f0',
              color: isDark ? '#94a3b8' : '#64748b'
            }}>

              {getTabCount(tab.id)}
            </span>
          </button>
        )}
      </div>

      {/* Orders Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

        {filteredOrders.map((order) => {
          const TypeIcon = typeIcons[order.type];
          const nextStatus = getNextStatus(order.status);
          return (
            <motion.div
              key={order.id}
              variants={itemVariants}
              className="glass-card rounded-2xl p-5 cursor-pointer transition-all hover:ring-2 hover:ring-amber-500/30"
              onClick={() => setSelectedOrder(order)}>

              <div className="flex items-start justify-between mb-4">
                <div>
                  <span
                    className="text-lg font-bold"
                    style={{
                      color: isDark ? '#f8fafc' : '#0f172a'
                    }}>

                    #{order.orderNumber}
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <TypeIcon
                      className="w-4 h-4"
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }} />

                    <span
                      className="text-sm capitalize"
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }}>

                      {order.type.replace('-', ' ')}
                    </span>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColors[order.status]}`}>

                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>

              <div
                className="text-sm mb-4"
                style={{
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                {order.tableNumber && `Table ${order.tableNumber}`}
                {order.roomNumber && `Room ${order.roomNumber}`}
                {!order.tableNumber && !order.roomNumber && 'Takeaway'}
              </div>

              <div className="flex items-center justify-between mb-4">
                <span
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                  {order.items.reduce((sum, i) => sum + i.quantity, 0)} items
                </span>
                <span
                  className="text-lg font-bold"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                  ${order.total.toFixed(2)}
                </span>
              </div>

              <div
                className="flex items-center justify-between pt-4 border-t"
                style={{
                  borderColor: isDark ? '#334155' : '#e2e8f0'
                }}>

                <div
                  className="flex items-center gap-1.5"
                  style={{
                    color: isDark ? '#64748b' : '#94a3b8'
                  }}>

                  <ClockIcon className="w-4 h-4" />
                  <span className="text-sm">{formatTime(order.createdAt)}</span>
                </div>

                {nextStatus &&
                <motion.button
                  whileTap={{
                    scale: 0.97
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateOrderStatus(order.id, nextStatus);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 transition-colors">

                    Mark{' '}
                    {nextStatus.charAt(0).toUpperCase() + nextStatus.slice(1)}
                  </motion.button>
                }
              </div>
            </motion.div>);

        })}
      </motion.div>

      {/* Floating Action Button */}
      <motion.button
        whileTap={{
          scale: 0.95
        }}
        onClick={onNewOrder}
        className="fixed bottom-6 right-6 p-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-xl shadow-amber-500/30 hover:shadow-amber-500/40 transition-shadow">

        <PlusIcon className="w-6 h-6" />
      </motion.button>

      {/* Order Detail Panel */}
      <AnimatePresence>
        {selectedOrder &&
        <>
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
            onClick={() => setSelectedOrder(null)}
            className="fixed inset-0 bg-black/50 z-40" />

            <motion.div
            initial={{
              opacity: 0,
              x: 300
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            exit={{
              opacity: 0,
              x: 300
            }}
            className="fixed right-0 top-0 h-full w-full max-w-md z-50 overflow-y-auto"
            style={{
              background: isDark ? '#0f172a' : '#ffffff'
            }}>

              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2
                  className="text-xl font-bold"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Order #{selectedOrder.orderNumber}
                  </h2>
                  <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 rounded-xl transition-colors"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9',
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    <XIcon className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Order Info */}
                  <div className="glass-card rounded-xl p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p
                        className="text-xs uppercase tracking-wider mb-1"
                        style={{
                          color: isDark ? '#64748b' : '#94a3b8'
                        }}>

                          Type
                        </p>
                        <p
                        className="font-medium capitalize"
                        style={{
                          color: isDark ? '#f8fafc' : '#0f172a'
                        }}>

                          {selectedOrder.type.replace('-', ' ')}
                        </p>
                      </div>
                      <div>
                        <p
                        className="text-xs uppercase tracking-wider mb-1"
                        style={{
                          color: isDark ? '#64748b' : '#94a3b8'
                        }}>

                          Location
                        </p>
                        <p
                        className="font-medium"
                        style={{
                          color: isDark ? '#f8fafc' : '#0f172a'
                        }}>

                          {selectedOrder.tableNumber ?
                        `Table ${selectedOrder.tableNumber}` :
                        selectedOrder.roomNumber ?
                        `Room ${selectedOrder.roomNumber}` :
                        'Takeaway'}
                        </p>
                      </div>
                      <div>
                        <p
                        className="text-xs uppercase tracking-wider mb-1"
                        style={{
                          color: isDark ? '#64748b' : '#94a3b8'
                        }}>

                          Status
                        </p>
                        <span
                        className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColors[selectedOrder.status]}`}>

                          {selectedOrder.status.charAt(0).toUpperCase() +
                        selectedOrder.status.slice(1)}
                        </span>
                      </div>
                      <div>
                        <p
                        className="text-xs uppercase tracking-wider mb-1"
                        style={{
                          color: isDark ? '#64748b' : '#94a3b8'
                        }}>

                          Time
                        </p>
                        <p
                        className="font-medium"
                        style={{
                          color: isDark ? '#f8fafc' : '#0f172a'
                        }}>

                          {formatTime(selectedOrder.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div>
                    <h3
                    className="text-sm font-semibold mb-3"
                    style={{
                      color: isDark ? '#f8fafc' : '#0f172a'
                    }}>

                      Items (
                      {selectedOrder.items.reduce(
                      (sum, i) => sum + i.quantity,
                      0
                    )}
                      )
                    </h3>
                    <div className="space-y-3">
                      {selectedOrder.items.map((item, index) =>
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-xl"
                      style={{
                        background: isDark ? '#1e293b' : '#f1f5f9'
                      }}>

                          <div className="flex items-center gap-3">
                            <span
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium"
                          style={{
                            background: isDark ? '#334155' : '#e2e8f0',
                            color: isDark ? '#f8fafc' : '#0f172a'
                          }}>

                              {item.quantity}x
                            </span>
                            <span
                          style={{
                            color: isDark ? '#f8fafc' : '#0f172a'
                          }}>

                              {item.menuItem.name}
                            </span>
                          </div>
                          <span
                        className="font-medium"
                        style={{
                          color: isDark ? '#f8fafc' : '#0f172a'
                        }}>

                            ${(item.menuItem.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                    )}
                    </div>
                  </div>

                  {/* Status Timeline */}
                  <div>
                    <h3
                    className="text-sm font-semibold mb-3"
                    style={{
                      color: isDark ? '#f8fafc' : '#0f172a'
                    }}>

                      Status Timeline
                    </h3>
                    <div className="space-y-3">
                      {[
                    'pending',
                    'preparing',
                    'ready',
                    'served',
                    'completed'].
                    map((status, index) => {
                      const statusOrder = [
                      'pending',
                      'preparing',
                      'ready',
                      'served',
                      'completed'];

                      const currentIndex = statusOrder.indexOf(
                        selectedOrder.status
                      );
                      const isCompleted =
                      index <= currentIndex &&
                      selectedOrder.status !== 'cancelled';
                      const isCurrent = status === selectedOrder.status;
                      return (
                        <div key={status} className="flex items-center gap-3">
                            <div
                            className={`w-3 h-3 rounded-full ${isCompleted ? 'bg-amber-500' : 'bg-slate-600'} ${isCurrent ? 'ring-4 ring-amber-500/30' : ''}`} />

                            <span
                            className={`text-sm capitalize ${isCompleted ? 'font-medium' : ''}`}
                            style={{
                              color: isCompleted ?
                              isDark ?
                              '#f8fafc' :
                              '#0f172a' :
                              isDark ?
                              '#64748b' :
                              '#94a3b8'
                            }}>

                              {status}
                            </span>
                            {isCurrent &&
                          <ChevronRightIcon className="w-4 h-4 text-amber-500" />
                          }
                          </div>);

                    })}
                    </div>
                  </div>

                  {/* Total */}
                  <div className="glass-card rounded-xl p-4">
                    <div className="space-y-2">
                      <div
                      className="flex justify-between text-sm"
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }}>

                        <span>Subtotal</span>
                        <span>${selectedOrder.subtotal.toFixed(2)}</span>
                      </div>
                      <div
                      className="flex justify-between text-sm"
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }}>

                        <span>Tax</span>
                        <span>${selectedOrder.tax.toFixed(2)}</span>
                      </div>
                      <div
                      className="flex justify-between text-sm"
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }}>

                        <span>Service Charge</span>
                        <span>${selectedOrder.serviceCharge.toFixed(2)}</span>
                      </div>
                      {selectedOrder.discount > 0 &&
                    <div className="flex justify-between text-sm text-emerald-400">
                          <span>Discount</span>
                          <span>-${selectedOrder.discount.toFixed(2)}</span>
                        </div>
                    }
                      <div
                      className="flex justify-between pt-2 border-t"
                      style={{
                        borderColor: isDark ? '#334155' : '#e2e8f0'
                      }}>

                        <span
                        className="font-semibold"
                        style={{
                          color: isDark ? '#f8fafc' : '#0f172a'
                        }}>

                          Total
                        </span>
                        <span className="text-xl font-bold text-amber-500">
                          ${selectedOrder.total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        }
      </AnimatePresence>
    </motion.div>);

}