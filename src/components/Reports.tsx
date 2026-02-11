import React, { useState, Children } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSignIcon,
  ClipboardListIcon,
  TrendingUpIcon,
  TagIcon } from
'lucide-react';
import { Order, DailyRevenue, MenuItem } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  PieChart,
  Pie,
  Cell } from
'recharts';
interface ReportsProps {
  orders: Order[];
  dailyRevenue: DailyRevenue[];
  menuItems: MenuItem[];
  isDark: boolean;
}
const dateRanges = [
{
  id: 'today',
  label: 'Today'
},
{
  id: 'week',
  label: 'This Week'
},
{
  id: 'month',
  label: 'This Month'
}];

const categoryColors = ['#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#ef4444'];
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
export function Reports({
  orders,
  dailyRevenue,
  menuItems,
  isDark
}: ReportsProps) {
  const [selectedRange, setSelectedRange] = useState('week');
  // Calculate stats
  const totalRevenue = dailyRevenue.reduce((sum, d) => sum + d.revenue, 0);
  const totalOrders = dailyRevenue.reduce((sum, d) => sum + d.orders, 0);
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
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
  slice(0, 8).
  map(([name, count]) => ({
    name: name.length > 18 ? name.slice(0, 18) + '...' : name,
    count
  }));
  // Category breakdown
  const categorySales: Record<string, number> = {};
  orders.forEach((order) => {
    order.items.forEach((item) => {
      categorySales[item.menuItem.category] =
      (categorySales[item.menuItem.category] || 0) +
      item.menuItem.price * item.quantity;
    });
  });
  const categoryData = Object.entries(categorySales).
  map(([name, value]) => ({
    name,
    value: Math.round(value)
  })).
  sort((a, b) => b.value - a.value);
  const topCategory = categoryData[0]?.name || 'N/A';
  const stats = [
  {
    label: 'Total Revenue',
    value: `$${totalRevenue.toFixed(2)}`,
    icon: DollarSignIcon,
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    label: 'Total Orders',
    value: totalOrders.toString(),
    icon: ClipboardListIcon,
    color: 'from-blue-500 to-blue-600'
  },
  {
    label: 'Avg Order Value',
    value: `$${avgOrderValue.toFixed(2)}`,
    icon: TrendingUpIcon,
    color: 'from-purple-500 to-purple-600'
  },
  {
    label: 'Top Category',
    value: topCategory,
    icon: TagIcon,
    color: 'from-amber-500 to-amber-600'
  }];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-6 space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1
          className="text-2xl font-bold"
          style={{
            color: isDark ? '#f8fafc' : '#0f172a'
          }}>

          Reports & Analytics
        </h1>

        {/* Date Range Selector */}
        <div
          className="flex items-center gap-2 p-1 rounded-xl"
          style={{
            background: isDark ? '#1e293b' : '#f1f5f9'
          }}>

          {dateRanges.map((range) =>
          <button
            key={range.id}
            onClick={() => setSelectedRange(range.id)}
            className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors`}
            style={{
              color:
              selectedRange === range.id ?
              isDark ?
              '#f8fafc' :
              '#0f172a' :
              isDark ?
              '#94a3b8' :
              '#64748b'
            }}>

              {selectedRange === range.id &&
            <motion.div
              layoutId="activeRange"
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
              <span className="relative z-10">{range.label}</span>
            </button>
          )}
        </div>
      </div>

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

              <div
                className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} w-fit mb-4`}>

                <Icon className="w-5 h-5 text-white" />
              </div>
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
            </motion.div>);

        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <motion.div
          variants={itemVariants}
          className="glass-card rounded-2xl p-6">

          <h2
            className="text-lg font-semibold mb-6"
            style={{
              color: isDark ? '#f8fafc' : '#0f172a'
            }}>

            Daily Revenue
          </h2>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dailyRevenue}
                margin={{
                  top: 0,
                  right: 0,
                  left: 0,
                  bottom: 0
                }}>

                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: isDark ? '#94a3b8' : '#64748b',
                    fontSize: 12
                  }} />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: isDark ? '#94a3b8' : '#64748b',
                    fontSize: 12
                  }}
                  tickFormatter={(value) => `$${value}`} />

                <Tooltip
                  contentStyle={{
                    background: isDark ? '#1e293b' : '#ffffff',
                    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
                    borderRadius: '12px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
                  }}
                  labelStyle={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}
                  formatter={(value: number) => [
                  `$${value.toFixed(2)}`,
                  'Revenue']
                  } />

                <Bar
                  dataKey="revenue"
                  fill="#f59e0b"
                  radius={[6, 6, 0, 0]}
                  barSize={40} />

              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          variants={itemVariants}
          className="glass-card rounded-2xl p-6">

          <h2
            className="text-lg font-semibold mb-6"
            style={{
              color: isDark ? '#f8fafc' : '#0f172a'
            }}>

            Sales by Category
          </h2>

          <div className="flex items-center gap-8">
            <div className="h-[200px] w-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value">

                    {categoryData.map((_, index) =>
                    <Cell
                      key={`cell-${index}`}
                      fill={categoryColors[index % categoryColors.length]} />

                    )}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: isDark ? '#1e293b' : '#ffffff',
                      border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
                      borderRadius: '12px'
                    }}
                    formatter={(value: number) => [`$${value}`, 'Sales']} />

                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex-1 space-y-3">
              {categoryData.map((cat, index) =>
              <div
                key={cat.name}
                className="flex items-center justify-between">

                  <div className="flex items-center gap-2">
                    <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      background:
                      categoryColors[index % categoryColors.length]
                    }} />

                    <span
                    style={{
                      color: isDark ? '#f8fafc' : '#0f172a'
                    }}>

                      {cat.name}
                    </span>
                  </div>
                  <span
                  className="font-medium"
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    ${cat.value}
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Top Selling Items */}
      <motion.div
        variants={itemVariants}
        className="glass-card rounded-2xl p-6">

        <h2
          className="text-lg font-semibold mb-6"
          style={{
            color: isDark ? '#f8fafc' : '#0f172a'
          }}>

          Top Selling Items
        </h2>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={topItems}
              layout="vertical"
              margin={{
                top: 0,
                right: 20,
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
                width={150} />

              <Tooltip
                contentStyle={{
                  background: isDark ? '#1e293b' : '#ffffff',
                  border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
                  borderRadius: '12px'
                }}
                formatter={(value: number) => [value, 'Sold']} />

              <Bar
                dataKey="count"
                fill="#f59e0b"
                radius={[0, 6, 6, 0]}
                barSize={24} />

            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </motion.div>);

}