'use client';

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  SlidersHorizontal,
  MapPin,
  Calendar,
  DollarSign,
  Star,
  Heart,
  Eye,
  MessageCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import AnimatedButton from '../components/AnimatedButton';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';
import { formatCurrency, formatRelativeTime } from '../utils/helpers';

// Mock data for products
const mockProducts = [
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
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      rating: 4.8,
    },
    isLiked: false,
    views: 124,
    isNegotiable: true,
  },
  {
    id: '2',
    title: 'Vintage Leather Jacket - Excellent Condition',
    price: 89,
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500'],
    location: 'New York, NY',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Thrifting',
    condition: 'good' as const,
    seller: {
      id: '2',
      name: 'Sarah Smith',
      rating: 4.9,
    },
    isLiked: true,
    views: 89,
    isNegotiable: false,
  },
  {
    id: '3',
    title: 'Tesla Model 3 - 2022',
    price: 45000,
    images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500'],
    location: 'Los Angeles, CA',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Cars',
    condition: 'like-new' as const,
    seller: {
      id: '3',
      name: 'Mike Johnson',
      rating: 4.7,
    },
    isLiked: false,
    views: 256,
    isNegotiable: true,
  },
  {
    id: '4',
    title: 'iPhone 14 Pro Max - Brand New',
    price: 1099,
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500'],
    location: 'Chicago, IL',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Devices',
    condition: 'new' as const,
    seller: {
      id: '4',
      name: 'Alex Chen',
      rating: 4.9,
    },
    isLiked: false,
    views: 178,
    isNegotiable: false,
  },
  {
    id: '5',
    title: 'Designer Handbag - Chanel',
    price: 1200,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'],
    location: 'Miami, FL',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Thrifting',
    condition: 'good' as const,
    seller: {
      id: '5',
      name: 'Emma Wilson',
      rating: 4.6,
    },
    isLiked: true,
    views: 203,
    isNegotiable: true,
  },
  {
    id: '6',
    title: 'Gaming PC - RTX 4080',
    price: 1899,
    images: ['https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500'],
    location: 'Seattle, WA',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Electronics',
    condition: 'like-new' as const,
    seller: {
      id: '6',
      name: 'David Lee',
      rating: 4.8,
    },
    isLiked: false,
    views: 145,
    isNegotiable: true,
  },
];

const categories = [
  'All Categories',
  'Cars',
  'Devices',
  'Thrifting',
  'Electronics',
  'Books',
];

const conditions = [
  'All Conditions',
  'New',
  'Like New',
  'Good',
  'Fair',
  'Poor',
];

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
];

const ListingsPage: React.FC = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedCondition, setSelectedCondition] = useState('All Conditions');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [products, setProducts] = useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);

  useEffect(() => {
    // Get search query from URL
    const { search, category } = router.query;
    if (search) {
      setSearchQuery(search as string);
    }
    if (category) {
      setSelectedCategory(category as string);
    }
  }, [router.query]);

  useEffect(() => {
    // Filter products based on search and filters
    let filtered = products;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'All Categories') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Condition filter
    if (selectedCondition !== 'All Conditions') {
      filtered = filtered.filter(product => product.condition === selectedCondition.toLowerCase().replace(' ', '-'));
    }

    // Price range filter
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'popular':
          return (b.views || 0) - (a.views || 0);
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  }, [searchQuery, selectedCategory, selectedCondition, priceRange, sortBy, products]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/listing?search=${encodeURIComponent(searchQuery)}`);
  };

  const handleLike = (productId: string) => {
    setProducts(prev => prev.map(product => 
      product.id === productId 
        ? { ...product, isLiked: !product.isLiked }
        : product
    ));
  };

  const handleView = (productId: string) => {
    // Increment view count
    setProducts(prev => prev.map(product => 
      product.id === productId 
        ? { ...product, views: (product.views || 0) + 1 }
        : product
    ));
  };

  const handleMessage = (productId: string) => {
    // Open chat with seller
    console.log('Open chat for product:', productId);
  };

  return (
    <>
      <Head>
        <title>Browse Listings - Listaria</title>
        <meta name="description" content="Browse thousands of items for sale on Listaria" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Browse Listings
            </h1>
            <p className="text-gray-600">
              {filteredProducts.length} items found
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}
            >
              <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden text-gray-500 hover:text-gray-700"
                  >
                    ×
                  </button>
                </div>

                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search
                  </label>
                  <form onSubmit={handleSearch}>
                    <div className="relative">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search items..."
                        className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="submit"
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-500"
                      >
                        <Search className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Condition */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Condition
                  </label>
                  <select
                    value={selectedCondition}
                    onChange={(e) => setSelectedCondition(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {conditions.map(condition => (
                      <option key={condition} value={condition}>{condition}</option>
                    ))}
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <div className="space-y-2">
                    <div className="flex space-x-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 10000])}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div className="text-sm text-gray-500">
                      ${priceRange[0]} - ${priceRange[1]}
                    </div>
                  </div>
                </div>

                {/* Clear Filters */}
                <AnimatedButton
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All Categories');
                    setSelectedCondition('All Conditions');
                    setPriceRange([0, 10000]);
                    setSortBy('newest');
                  }}
                  variant="outline"
                  size="sm"
                  fullWidth
                >
                  Clear Filters
                </AnimatedButton>
              </div>
            </motion.div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-lg p-4 mb-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setShowFilters(!showFilters)}
                      className="lg:hidden flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      <span>Filters</span>
                    </button>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-lg ${
                          viewMode === 'grid' 
                            ? 'bg-blue-500 text-white' 
                            : 'text-gray-500 hover:bg-gray-100'
                        }`}
                      >
                        <Grid className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded-lg ${
                          viewMode === 'list' 
                            ? 'bg-blue-500 text-white' 
                            : 'text-gray-500 hover:bg-gray-100'
                        }`}
                      >
                        <List className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">
                      {filteredProducts.length} results
                    </span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {sortOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>

              {/* Products Grid */}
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
                {filteredProducts.map((product, index) => (
                  <motion.div key={product.id} variants={staggerItem}>
                    <ProductCard
                      product={product}
                      onLike={handleLike}
                      onView={handleView}
                      onMessage={handleMessage}
                      className={viewMode === 'list' ? 'flex flex-row' : ''}
                    />
                  </motion.div>
                ))}
              </motion.div>

              {/* No Results */}
              {filteredProducts.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No items found
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Try adjusting your search or filter criteria
                  </p>
                  <AnimatedButton
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All Categories');
                      setSelectedCondition('All Conditions');
                      setPriceRange([0, 10000]);
                    }}
                    variant="primary"
                  >
                    Clear Filters
                  </AnimatedButton>
                </motion.div>
              )}

              {/* Load More */}
              {filteredProducts.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mt-12"
                >
                  <AnimatedButton
                    variant="outline"
                    size="lg"
                    animation="pulse"
                  >
                    Load More Items
                  </AnimatedButton>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default ListingsPage;
