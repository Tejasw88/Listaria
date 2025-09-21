'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { Laptop, Grid, List } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { staggerContainer, staggerItem } from '@/utils/animations';

// Mock electronics data
const mockElectronics = [
  {
    id: '1',
    title: 'MacBook Pro 16" M2 Max - Like New',
    price: 2499,
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500'],
    location: 'San Francisco, CA',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Electronics',
    condition: 'like-new' as const,
    seller: {
      id: '1',
      name: 'John Doe',
      rating: 4.8,
    },
    isLiked: false,
    views: 124,
    isNegotiable: true,
  },
  {
    id: '2',
    title: 'Gaming PC - RTX 4080',
    price: 1899,
    images: ['https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500'],
    location: 'Seattle, WA',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Electronics',
    condition: 'like-new' as const,
    seller: {
      id: '2',
      name: 'David Lee',
      rating: 4.8,
    },
    isLiked: false,
    views: 145,
    isNegotiable: true,
  },
];

const ElectronicsPage: React.FC = () => {
  const [electronics, setElectronics] = useState(mockElectronics);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleLike = (itemId: string) => {
    setElectronics(prev => prev.map(item => 
      item.id === itemId ? { ...item, isLiked: !item.isLiked } : item
    ));
  };

  const handleView = (itemId: string) => {
    setElectronics(prev => prev.map(item => 
      item.id === itemId ? { ...item, views: (item.views || 0) + 1 } : item
    ));
  };

  const handleMessage = (itemId: string) => {
    console.log('Open chat for item:', itemId);
  };

  return (
    <>
      <Head>
        <title>Electronics for Sale - Listaria</title>
        <meta name="description" content="Find the latest electronics and tech gadgets for sale on Listaria." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Navbar />

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="flex items-center justify-center space-x-3 mb-6">
                <Laptop className="w-12 h-12" />
                <h1 className="text-5xl font-bold">Electronics</h1>
              </div>
              <p className="text-xl text-orange-100 max-w-2xl mx-auto">
                Discover the latest electronics and tech gadgets from trusted sellers.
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
                {electronics.length} items found
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${
                    viewMode === 'grid' 
                      ? 'bg-orange-500 text-white' 
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${
                    viewMode === 'list' 
                      ? 'bg-orange-500 text-white' 
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Electronics Grid */}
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
            {electronics.map((item, index) => (
              <motion.div key={item.id} variants={staggerItem}>
                <ProductCard
                  product={item}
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

export default ElectronicsPage;
