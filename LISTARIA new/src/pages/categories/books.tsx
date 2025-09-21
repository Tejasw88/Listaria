'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { BookOpen, Grid, List } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { staggerContainer, staggerItem } from '@/utils/animations';

// Mock books data
const mockBooks = [
  {
    id: '1',
    title: 'The Great Gatsby - First Edition',
    price: 45,
    images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500'],
    location: 'Boston, MA',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Books',
    condition: 'good' as const,
    seller: {
      id: '1',
      name: 'Book Lover',
      rating: 4.9,
    },
    isLiked: false,
    views: 67,
    isNegotiable: true,
  },
  {
    id: '2',
    title: 'Computer Science Textbook Collection',
    price: 120,
    images: ['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500'],
    location: 'Austin, TX',
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Books',
    condition: 'good' as const,
    seller: {
      id: '2',
      name: 'Student Seller',
      rating: 4.7,
    },
    isLiked: true,
    views: 89,
    isNegotiable: true,
  },
];

const BooksPage: React.FC = () => {
  const [books, setBooks] = useState(mockBooks);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleLike = (bookId: string) => {
    setBooks(prev => prev.map(book => 
      book.id === bookId ? { ...book, isLiked: !book.isLiked } : book
    ));
  };

  const handleView = (bookId: string) => {
    setBooks(prev => prev.map(book => 
      book.id === bookId ? { ...book, views: (book.views || 0) + 1 } : book
    ));
  };

  const handleMessage = (bookId: string) => {
    console.log('Open chat for book:', bookId);
  };

  return (
    <>
      <Head>
        <title>Books for Sale - Listaria</title>
        <meta name="description" content="Find textbooks, novels, and educational books for sale on Listaria." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Navbar />

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="flex items-center justify-center space-x-3 mb-6">
                <BookOpen className="w-12 h-12" />
                <h1 className="text-5xl font-bold">Books</h1>
              </div>
              <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
                Discover textbooks, novels, and educational books from students and book lovers.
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
                {books.length} books found
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${
                    viewMode === 'grid' 
                      ? 'bg-indigo-500 text-white' 
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${
                    viewMode === 'list' 
                      ? 'bg-indigo-500 text-white' 
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Books Grid */}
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
            {books.map((book, index) => (
              <motion.div key={book.id} variants={staggerItem}>
                <ProductCard
                  product={book}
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

export default BooksPage;
