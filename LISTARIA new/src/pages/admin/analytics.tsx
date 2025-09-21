'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { BarChart3, PieChart, TrendingUp, Users, DollarSign, Package } from 'lucide-react';
import AdminSidebar from '@/components/AdminSidebar';
import { fadeInUp, staggerContainer, staggerItem } from '@/utils/animations';
import { formatCurrency } from '@/utils/helpers';

const AdminAnalyticsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30d');

  const analyticsData = {
    revenue: {
      current: 456789,
      previous: 423456,
      growth: 7.9,
    },
    users: {
      total: 15420,
      active: 8923,
      new: 234,
      growth: 15.2,
    },
    listings: {
      total: 8934,
      active: 7234,
      pending: 234,
      growth: 8.5,
    },
  };

  return (
    <>
      <Head>
        <title>Analytics - Listaria Admin</title>
        <meta name="description" content="View analytics and insights for Listaria" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50 flex">
        <AdminSidebar
          isCollapsed={false}
          onToggle={() => {}}
          currentPath="/admin/analytics"
          onSignOut={() => {}}
        />

        <div className="flex-1 ml-64">
          <div className="p-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
              <p className="text-gray-600">View detailed analytics and insights</p>
            </motion.div>

            {/* Time Range Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <div className="flex space-x-2">
                {['7d', '30d', '90d', '1y'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      timeRange === range
                        ? 'bg-blue-500 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Analytics Cards */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
            >
              {[
                {
                  title: 'Total Revenue',
                  value: formatCurrency(analyticsData.revenue.current),
                  change: `+${analyticsData.revenue.growth}%`,
                  icon: DollarSign,
                  color: 'green',
                },
                {
                  title: 'Total Users',
                  value: analyticsData.users.total.toLocaleString(),
                  change: `+${analyticsData.users.growth}%`,
                  icon: Users,
                  color: 'blue',
                },
                {
                  title: 'Total Listings',
                  value: analyticsData.listings.total.toLocaleString(),
                  change: `+${analyticsData.listings.growth}%`,
                  icon: Package,
                  color: 'purple',
                },
              ].map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    variants={staggerItem}
                    className="bg-white rounded-xl shadow-lg p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-lg bg-${card.color}-100`}>
                        <Icon className={`w-6 h-6 text-${card.color}-600`} />
                      </div>
                      <div className="flex items-center space-x-1 text-green-600">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-sm font-medium">{card.change}</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
                    <p className="text-sm text-gray-600">{card.title}</p>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Charts Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Chart</h3>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-12 h-12 text-gray-400" />
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Distribution</h3>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <PieChart className="w-12 h-12 text-gray-400" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminAnalyticsPage;
