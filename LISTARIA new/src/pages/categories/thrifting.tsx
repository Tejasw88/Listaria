'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { Shirt, Grid, List } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { staggerContainer, staggerItem } from '@/utils/animations';

// Mock thrifting data
const mockThrifting = [
  {
    id: '1',
    title: 'Vintage Leather Jacket - Excellent Condition',
    price: 89,
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500'],
    location: 'New York, NY',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Thrifting',
    condition: 'good' as const,
    seller: {
      id: '1',
      name: 'Sarah Smith',
      rating: 4.9,
    },
    isLiked: true,
    views: 89,
    isNegotiable: false,
  },
  {
    id: '2',
    title: 'Designer Handbag - Chanel',
    price: 1200,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'],
    location: 'Miami, FL',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Thrifting',
    condition: 'good' as const,
    seller: {
      id: '2',
      name: 'Emma Wilson',
      rating: 4.6,
    },
    isLiked: true,
    views: 203,
    isNegotiable: true,
  },
];

const ThriftingPage: React.FC = () => {
  const [items, setItems] = useState(mockThrifting);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleLike = (itemId: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, isLiked: !item.isLiked } : item
    ));
  };

  const handleView = (itemId: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, views: (item.views || 0) + 1 } : item
    ));
  };

  const handleMessage = (itemId: string) => {
    console.log('Open chat for item:', itemId);
  };

  return (
    <>
      <Head>
        <title>Thrifting - Listaria</title>
        <meta name="description" content="Discover unique vintage and second-hand items on Listaria." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Navbar />

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="flex items-center justify-center space-x-3 mb-6">
                <Shirt className="w-12 h-12" />
                <h1 className="text-5xl font-bold">Thrifting</h1>
              </div>
              <p className="text-xl text-green-100 max-w-2xl mx-auto">
                Find unique vintage and second-hand items that tell a story.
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
                {items.length} items found
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${
                    viewMode === 'grid' 
                      ? 'bg-green-500 text-white' 
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${
                    viewMode === 'list' 
                      ? 'bg-green-500 text-white' 
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Items Grid */}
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
            {items.map((item, index) => (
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

export default ThriftingPage;
