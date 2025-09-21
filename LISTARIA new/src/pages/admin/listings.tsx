'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { Package, Search, Filter, MoreVertical, Eye, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import AdminSidebar from '@/components/AdminSidebar';
import AnimatedButton from '@/components/AnimatedButton';
import { fadeInUp, staggerContainer, staggerItem } from '@/utils/animations';
import { formatCurrency, formatRelativeTime } from '@/utils/helpers';

// Mock listings data
const mockListings = [
  {
    id: '1',
    title: 'MacBook Pro 16" M2 Max - Like New',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100',
    category: 'Electronics',
    status: 'active',
    seller: 'John Doe',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    views: 124,
    likes: 23,
  },
  {
    id: '2',
    title: 'Tesla Model 3 - 2022',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=100',
    category: 'Cars',
    status: 'pending',
    seller: 'Mike Johnson',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    views: 256,
    likes: 45,
  },
  {
    id: '3',
    title: 'Vintage Leather Jacket',
    price: 89,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100',
    category: 'Thrifting',
    status: 'rejected',
    seller: 'Sarah Smith',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    views: 89,
    likes: 12,
  },
];

const AdminListingsPage: React.FC = () => {
  const [listings, setListings] = useState(mockListings);
  const [filteredListings, setFilteredListings] = useState(mockListings);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    let filtered = listings;

    if (query) {
      filtered = filtered.filter(listing =>
        listing.title.toLowerCase().includes(query.toLowerCase()) ||
        listing.seller.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(listing => listing.status === statusFilter);
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(listing => listing.category === categoryFilter);
    }

    setFilteredListings(filtered);
  };

  const handleStatusChange = (listingId: string, newStatus: string) => {
    setListings(prev => prev.map(listing => 
      listing.id === listingId ? { ...listing, status: newStatus } : listing
    ));
    setFilteredListings(prev => prev.map(listing => 
      listing.id === listingId ? { ...listing, status: newStatus } : listing
    ));
  };

  const getStatusColor = (status: string) => {
    const colors = {
      active: 'text-green-600 bg-green-100',
      pending: 'text-yellow-600 bg-yellow-100',
      rejected: 'text-red-600 bg-red-100',
    };
    return colors[status as keyof typeof colors] || colors.pending;
  };

  React.useEffect(() => {
    handleSearch(searchQuery);
  }, [statusFilter, categoryFilter]);

  return (
    <>
      <Head>
        <title>Listings Management - Listaria Admin</title>
        <meta name="description" content="Manage product listings on Listaria" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50 flex">
        <AdminSidebar
          isCollapsed={false}
          onToggle={() => {}}
          currentPath="/admin/listings"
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Listings Management</h1>
              <p className="text-gray-600">Manage product listings and categories</p>
            </motion.div>

            {/* Filters and Search */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 mb-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search listings..."
                      value={searchQuery}
                      onChange={(e) => handleSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="rejected">Rejected</option>
                </select>

                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Categories</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Cars">Cars</option>
                  <option value="Thrifting">Thrifting</option>
                </select>
              </div>
            </motion.div>

            {/* Listings Grid */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredListings.map((listing, index) => (
                <motion.div
                  key={listing.id}
                  variants={staggerItem}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={listing.image}
                          alt={listing.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900 line-clamp-2">{listing.title}</h3>
                          <p className="text-sm text-gray-600">{listing.seller}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(listing.status)}`}>
                        {listing.status}
                      </span>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Price:</span>
                        <span className="font-semibold">{formatCurrency(listing.price)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Category:</span>
                        <span className="text-gray-900">{listing.category}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Views:</span>
                        <span className="text-gray-900">{listing.views}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Likes:</span>
                        <span className="text-gray-900">{listing.likes}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Posted:</span>
                        <span className="text-gray-900">{formatRelativeTime(listing.createdAt)}</span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <AnimatedButton
                        variant="outline"
                        size="sm"
                        icon={<Eye className="w-4 h-4" />}
                        fullWidth
                      >
                        View
                      </AnimatedButton>
                      {listing.status === 'pending' && (
                        <>
                          <AnimatedButton
                            onClick={() => handleStatusChange(listing.id, 'active')}
                            variant="primary"
                            size="sm"
                            icon={<CheckCircle className="w-4 h-4" />}
                          >
                            Approve
                          </AnimatedButton>
                          <AnimatedButton
                            onClick={() => handleStatusChange(listing.id, 'rejected')}
                            variant="secondary"
                            size="sm"
                            icon={<XCircle className="w-4 h-4" />}
                          >
                            Reject
                          </AnimatedButton>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminListingsPage;
