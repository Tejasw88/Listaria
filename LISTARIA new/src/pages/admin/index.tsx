'use client';

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { 
  Users, 
  Package, 
  DollarSign, 
  TrendingUp, 
  Eye,
  ShoppingCart,
  Star,
  Calendar,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import AdminSidebar from '@/components/AdminSidebar';
import AnimatedButton from '@/components/AnimatedButton';
import { fadeInUp, staggerContainer, staggerItem } from '@/utils/animations';
import { formatCurrency, formatRelativeTime } from '@/utils/helpers';

// Mock analytics data
const mockAnalytics = {
  overview: {
    totalUsers: 15420,
    totalListings: 8934,
    totalRevenue: 2456789,
    totalOrders: 12345,
    activeUsers: 8923,
    newUsers: 234,
    conversionRate: 12.5,
    averageOrderValue: 199.50,
  },
  revenue: {
    currentMonth: 456789,
    lastMonth: 423456,
    growth: 7.9,
    daily: [
      { date: '2024-01-01', revenue: 12000 },
      { date: '2024-01-02', revenue: 15000 },
      { date: '2024-01-03', revenue: 18000 },
      { date: '2024-01-04', revenue: 14000 },
      { date: '2024-01-05', revenue: 16000 },
      { date: '2024-01-06', revenue: 19000 },
      { date: '2024-01-07', revenue: 22000 },
    ],
  },
  users: {
    total: 15420,
    active: 8923,
    new: 234,
    growth: 15.2,
  },
  categories: [
    { name: 'Electronics', value: 35, count: 3124, color: 'bg-blue-500' },
    { name: 'Cars', value: 25, count: 2234, color: 'bg-green-500' },
    { name: 'Devices', value: 20, count: 1789, color: 'bg-purple-500' },
    { name: 'Thrifting', value: 15, count: 1345, color: 'bg-pink-500' },
    { name: 'Books', value: 5, count: 442, color: 'bg-yellow-500' },
  ],
  recentOrders: [
    {
      id: 'ORD-001',
      user: 'John Doe',
      product: 'MacBook Pro 16" M2 Max',
      amount: 2499,
      status: 'completed',
      date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'ORD-002',
      user: 'Sarah Smith',
      product: 'Tesla Model 3',
      amount: 45000,
      status: 'processing',
      date: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'ORD-003',
      user: 'Mike Johnson',
      product: 'iPhone 14 Pro Max',
      amount: 1099,
      status: 'shipped',
      date: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    },
  ],
  topSellers: [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      totalSales: 45678,
      totalOrders: 234,
      rating: 4.8,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    },
    {
      id: '2',
      name: 'Sarah Smith',
      email: 'sarah@example.com',
      totalSales: 38945,
      totalOrders: 189,
      rating: 4.9,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      totalSales: 32123,
      totalOrders: 156,
      rating: 4.7,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    },
  ],
};

const AdminDashboard: React.FC = () => {
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [analytics, setAnalytics] = useState(mockAnalytics);
  const [timeRange, setTimeRange] = useState('7d');

  const handleSignOut = () => {
    // Handle sign out
    router.push('/');
  };

  const getStatusColor = (status: string) => {
    const colors = {
      completed: 'text-green-600 bg-green-100',
      processing: 'text-yellow-600 bg-yellow-100',
      shipped: 'text-blue-600 bg-blue-100',
      cancelled: 'text-red-600 bg-red-100',
    };
    return colors[status as keyof typeof colors] || colors.processing;
  };

  const overviewCards = [
    {
      title: 'Total Users',
      value: analytics.overview.totalUsers.toLocaleString(),
      change: `+${analytics.overview.newUsers} this week`,
      icon: Users,
      color: 'blue',
      trend: 'up',
    },
    {
      title: 'Total Listings',
      value: analytics.overview.totalListings.toLocaleString(),
      change: '+12% from last month',
      icon: Package,
      color: 'green',
      trend: 'up',
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(analytics.overview.totalRevenue),
      change: `+${analytics.revenue.growth}% from last month`,
      icon: DollarSign,
      color: 'purple',
      trend: 'up',
    },
    {
      title: 'Total Orders',
      value: analytics.overview.totalOrders.toLocaleString(),
      change: '+8% from last month',
      icon: ShoppingCart,
      color: 'orange',
      trend: 'up',
    },
  ];

  return (
    <>
      <Head>
        <title>Admin Dashboard - Listaria</title>
        <meta name="description" content="Listaria admin dashboard" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50 flex">
        <AdminSidebar
          isCollapsed={isCollapsed}
          onToggle={() => setIsCollapsed(!isCollapsed)}
          currentPath="/admin"
          onSignOut={handleSignOut}
        />

        <div className={`flex-1 transition-all duration-300 ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="p-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
              <p className="text-gray-600">Welcome back! Here's what's happening with your marketplace.</p>
            </motion.div>

            {/* Time Range Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-700">Time Range:</span>
                <div className="flex space-x-2">
                  {['7d', '30d', '90d', '1y'].map((range) => (
                    <button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                        timeRange === range
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Overview Cards */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            >
              {overviewCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    variants={staggerItem}
                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-lg bg-${card.color}-100`}>
                        <Icon className={`w-6 h-6 text-${card.color}-600`} />
                      </div>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-sm font-medium">+{card.trend === 'up' ? '12' : '5'}%</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
                    <p className="text-sm text-gray-600 mb-2">{card.title}</p>
                    <p className="text-xs text-gray-500">{card.change}</p>
                  </motion.div>
                );
              })}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Revenue Chart */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Revenue Overview</h3>
                  <BarChart3 className="w-5 h-5 text-gray-600" />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {formatCurrency(analytics.revenue.currentMonth)}
                      </p>
                      <p className="text-sm text-gray-600">This month</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-green-600 font-medium">
                        +{analytics.revenue.growth}%
                      </p>
                      <p className="text-xs text-gray-600">vs last month</p>
                    </div>
                  </div>
                  
                  {/* Simple bar chart representation */}
                  <div className="space-y-2">
                    {analytics.revenue.daily.map((day, index) => (
                      <div key={day.date} className="flex items-center space-x-3">
                        <span className="text-xs text-gray-600 w-12">
                          {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${(day.revenue / 25000) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-600 w-16 text-right">
                          {formatCurrency(day.revenue)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Category Distribution */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Category Distribution</h3>
                  <PieChart className="w-5 h-5 text-gray-600" />
                </div>
                
                <div className="space-y-4">
                  {analytics.categories.map((category, index) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded-full ${category.color}`} />
                        <span className="text-sm font-medium text-gray-900">{category.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900">{category.count}</p>
                        <p className="text-xs text-gray-600">{category.value}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Orders */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
                  <Activity className="w-5 h-5 text-gray-600" />
                </div>
                
                <div className="space-y-4">
                  {analytics.recentOrders.map((order, index) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">
                              {order.user.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{order.user}</p>
                            <p className="text-xs text-gray-600">{order.product}</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900">
                          {formatCurrency(order.amount)}
                        </p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Top Sellers */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Top Sellers</h3>
                  <Star className="w-5 h-5 text-gray-600" />
                </div>
                
                <div className="space-y-4">
                  {analytics.topSellers.map((seller, index) => (
                    <div key={seller.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={seller.avatar}
                          alt={seller.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{seller.name}</p>
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-yellow-400 fill-current" />
                            <span className="text-xs text-gray-600">{seller.rating}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900">
                          {formatCurrency(seller.totalSales)}
                        </p>
                        <p className="text-xs text-gray-600">{seller.totalOrders} orders</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
