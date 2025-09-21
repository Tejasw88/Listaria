'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { Smartphone, Grid, List } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import AnimatedButton from '@/components/AnimatedButton';
import { staggerContainer, staggerItem } from '@/utils/animations';

// Mock devices data
const mockDevices = [
  {
    id: '1',
    title: 'iPhone 14 Pro Max - Brand New',
    price: 1099,
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500'],
    location: 'Chicago, IL',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Devices',
    condition: 'new' as const,
    seller: {
      id: '1',
      name: 'Alex Chen',
      rating: 4.9,
    },
    isLiked: false,
    views: 178,
    isNegotiable: false,
  },
  {
    id: '2',
    title: 'Samsung Galaxy S23 Ultra',
    price: 999,
    images: ['https://images.unsplash.com/photo-1511707171631-9ed2a14e0d10?w=500'],
    location: 'New York, NY',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Devices',
    condition: 'like-new' as const,
    seller: {
      id: '2',
      name: 'Sarah Kim',
      rating: 4.7,
    },
    isLiked: true,
    views: 145,
    isNegotiable: true,
  },
];

const DevicesPage: React.FC = () => {
  const [devices, setDevices] = useState(mockDevices);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleLike = (deviceId: string) => {
    setDevices(prev => prev.map(device => 
      device.id === deviceId ? { ...device, isLiked: !device.isLiked } : device
    ));
  };

  const handleView = (deviceId: string) => {
    setDevices(prev => prev.map(device => 
      device.id === deviceId ? { ...device, views: (device.views || 0) + 1 } : device
    ));
  };

  const handleMessage = (deviceId: string) => {
    console.log('Open chat for device:', deviceId);
  };

  return (
    <>
      <Head>
        <title>Devices for Sale - Listaria</title>
        <meta name="description" content="Find the latest smartphones, tablets, and tech devices for sale on Listaria." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Navbar />

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="flex items-center justify-center space-x-3 mb-6">
                <Smartphone className="w-12 h-12" />
                <h1 className="text-5xl font-bold">Devices for Sale</h1>
              </div>
              <p className="text-xl text-purple-100 max-w-2xl mx-auto">
                Discover the latest smartphones, tablets, and tech devices from trusted sellers.
              </p>
            </motion.div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Toolbar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-4 mb-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">
                {devices.length} devices found
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${
                    viewMode === 'grid' 
                      ? 'bg-purple-500 text-white' 
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${
                    viewMode === 'list' 
                      ? 'bg-purple-500 text-white' 
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Devices Grid */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            }`}
          >
            {devices.map((device, index) => (
              <motion.div key={device.id} variants={staggerItem}>
                <ProductCard
                  product={device}
                  onLike={handleLike}
                  onView={handleView}
                  onMessage={handleMessage}
                  className={viewMode === 'list' ? 'flex flex-row' : ''}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default DevicesPage;
