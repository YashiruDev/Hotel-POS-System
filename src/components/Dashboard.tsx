import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSignIcon,
  ClipboardListIcon,
  ShoppingBagIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  ArrowRightIcon,
  UtensilsCrossedIcon,
  BedDoubleIcon,
  PackageIcon } from
'lucide-react';
import { Order, MenuItem, Staff, ViewType } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell } from
'recharts';
interface DashboardProps {
  orders: Order[];
  menuItems: MenuItem[];
  currentStaff: Staff;
  isDark: boolean;
  onViewChange: (view: ViewType) => void;
  onNewOrder: () => void;
}
const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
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
const statusColors: Record<string, string> = {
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
export function Dashboard({
  orders,
  menuItems,
  currentStaff,
  isDark,
  onViewChange,
  onNewOrder
}: DashboardProps) {
  const now = new Date();
  const hour = now.getHours();
  const greeting =
  hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  // Calculate stats
  const todayOrders = orders.filter((o) => {
    const orderDate = new Date(o.createdAt);
    return orderDate.toDateString() === now.toDateString();
  });
  const todayRevenue = todayOrders.
  filter((o) => o.status === 'completed').
  reduce((sum, o) => sum + o.total, 0);
  const activeOrders = orders.filter((o) =>
  ['pending', 'preparing', 'ready', 'served'].includes(o.status)
  ).length;
  const itemsSold = todayOrders.
  filter((o) => o.status === 'completed').
  reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0), 0);
  const avgOrderValue =
  todayOrders.length > 0 ?
  todayRevenue /
  todayOrders.filter((o) => o.status === 'completed').length || 0 :
  0;
  // Top selling items
  const itemSales: Record<string, number> = {};
  orders.forEach((order) => {
    order.items.forEach((item) => {
      itemSales[item.menuItem.name] =
      (itemSales[item.menuItem.name] || 0) + item.quantity;
    });
  });
  const topItems = Object.entries(itemSales).
  sort((a, b) => b[1] - a[1]).
  slice(0, 5).
  map(([name, count]) => ({
    name: name.length > 20 ? name.slice(0, 20) + '...' : name,
    count
  }));
  const recentOrders = [...orders].
  sort(
    (a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).
  slice(0, 8);
  const stats = [
  {
    label: "Today's Revenue",
    value: `$${todayRevenue.toFixed(2)}`,
    icon: DollarSignIcon,
    trend: 12.5,
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    label: 'Active Orders',
    value: activeOrders.toString(),
    icon: ClipboardListIcon,
    trend: 8,
    color: 'from-blue-500 to-blue-600'
  },
  {
    label: 'Items Sold',
    value: itemsSold.toString(),
    icon: ShoppingBagIcon,
    trend: -3.2,
    color: 'from-purple-500 to-purple-600'
  },
  {
    label: 'Avg Order Value',
    value: `$${avgOrderValue.toFixed(2)}`,
    icon: TrendingUpIcon,
    trend: 5.8,
    color: 'from-amber-500 to-amber-600'
  }];

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-6 space-y-6">

      {/* Welcome Banner */}
      <motion.div
        variants={itemVariants}
        className="glass-card rounded-2xl p-6">

        <h1
          className="text-2xl font-bold"
          style={{
            color: isDark ? '#f8fafc' : '#0f172a'
          }}>

          {greeting}, {currentStaff.name.split(' ')[0]}
        </h1>
        <p
          style={{
            color: isDark ? '#94a3b8' : '#64748b'
          }}>

          Here's what's happening at Grand Hotel today
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              custom={index}
              className="glass-card rounded-2xl p-5">

              <div className="flex items-start justify-between">
                <div
                  className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>

                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-medium ${stat.trend >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>

                  {stat.trend >= 0 ?
                  <TrendingUpIcon className="w-4 h-4" /> :

                  <TrendingDownIcon className="w-4 h-4" />
                  }
                  {Math.abs(stat.trend)}%
                </div>
              </div>
              <div className="mt-4">
                <p
                  className="text-2xl font-bold"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                  {stat.value}
                </p>
                <p
                  className="text-sm mt-1"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                  {stat.label}
                </p>
              </div>
            </motion.div>);

        })}
      </div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
        <motion.button
          whileTap={{
            scale: 0.97
          }}
          onClick={onNewOrder}
          className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg shadow-amber-500/25">

          + New Order
        </motion.button>
        <motion.button
          whileTap={{
            scale: 0.97
          }}
          onClick={() => onViewChange('menu')}
          className="px-6 py-3 rounded-xl font-semibold transition-all"
          style={{
            background: isDark ? '#1e293b' : '#f1f5f9',
            color: isDark ? '#f8fafc' : '#0f172a'
          }}>

          View Menu
        </motion.button>
        <motion.button
          whileTap={{
            scale: 0.97
          }}
          onClick={() => onViewChange('reports')}
          className="px-6 py-3 rounded-xl font-semibold transition-all"
          style={{
            background: isDark ? '#1e293b' : '#f1f5f9',
            color: isDark ? '#f8fafc' : '#0f172a'
          }}>

          Today's Report
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 glass-card rounded-2xl p-6">

          <div className="flex items-center justify-between mb-4">
            <h2
              className="text-lg font-semibold"
              style={{
                color: isDark ? '#f8fafc' : '#0f172a'
              }}>

              Recent Orders
            </h2>
            <button
              onClick={() => onViewChange('orders')}
              className="text-amber-500 hover:text-amber-400 text-sm font-medium flex items-center gap-1">

              View all <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr
                  style={{
                    color: isDark ? '#64748b' : '#64748b'
                  }}>

                  <th className="text-left text-xs font-medium uppercase tracking-wider pb-3">
                    Order
                  </th>
                  <th className="text-left text-xs font-medium uppercase tracking-wider pb-3">
                    Type
                  </th>
                  <th className="text-left text-xs font-medium uppercase tracking-wider pb-3">
                    Location
                  </th>
                  <th className="text-left text-xs font-medium uppercase tracking-wider pb-3">
                    Items
                  </th>
                  <th className="text-left text-xs font-medium uppercase tracking-wider pb-3">
                    Total
                  </th>
                  <th className="text-left text-xs font-medium uppercase tracking-wider pb-3">
                    Status
                  </th>
                  <th className="text-left text-xs font-medium uppercase tracking-wider pb-3">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody
                className="divide-y"
                style={{
                  borderColor: isDark ? '#1e293b' : '#e2e8f0'
                }}>

                {recentOrders.map((order) => {
                  const TypeIcon = typeIcons[order.type];
                  return (
                    <tr key={order.id}>
                      <td className="py-3">
                        <span
                          className="font-semibold"
                          style={{
                            color: isDark ? '#f8fafc' : '#0f172a'
                          }}>

                          #{order.orderNumber}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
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
                      </td>
                      <td className="py-3">
                        <span
                          style={{
                            color: isDark ? '#94a3b8' : '#64748b'
                          }}>

                          {order.tableNumber ?
                          `Table ${order.tableNumber}` :
                          order.roomNumber ?
                          `Room ${order.roomNumber}` :
                          '—'}
                        </span>
                      </td>
                      <td className="py-3">
                        <span
                          style={{
                            color: isDark ? '#94a3b8' : '#64748b'
                          }}>

                          {order.items.reduce((sum, i) => sum + i.quantity, 0)}
                        </span>
                      </td>
                      <td className="py-3">
                        <span
                          className="font-medium"
                          style={{
                            color: isDark ? '#f8fafc' : '#0f172a'
                          }}>

                          ${order.total.toFixed(2)}
                        </span>
                      </td>
                      <td className="py-3">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColors[order.status]}`}>

                          {order.status.charAt(0).toUpperCase() +
                          order.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-3">
                        <span
                          className="text-sm"
                          style={{
                            color: isDark ? '#64748b' : '#94a3b8'
                          }}>

                          {formatTime(order.createdAt)}
                        </span>
                      </td>
                    </tr>);

                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Top Selling Items */}
        <motion.div
          variants={itemVariants}
          className="glass-card rounded-2xl p-6">

          <h2
            className="text-lg font-semibold mb-4"
            style={{
              color: isDark ? '#f8fafc' : '#0f172a'
            }}>

            Top Selling Items
          </h2>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topItems}
                layout="vertical"
                margin={{
                  top: 0,
                  right: 0,
                  left: 0,
                  bottom: 0
                }}>

                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: isDark ? '#94a3b8' : '#64748b',
                    fontSize: 12
                  }}
                  width={120} />

                <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={24}>
                  {topItems.map((_, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={
                    index === 0 ? '#f59e0b' : isDark ? '#334155' : '#e2e8f0'
                    } />

                  )}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </motion.div>);

}