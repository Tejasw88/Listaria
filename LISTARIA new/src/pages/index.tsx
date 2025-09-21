'use client';

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Search, 
  ArrowRight, 
  Star, 
  Shield, 
  Truck, 
  Heart,
  TrendingUp,
  Users,
  Package,
  DollarSign
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import AnimatedButton from '../components/AnimatedButton';
import { CATEGORIES } from '../utils/constants';
import { fadeInUp, staggerContainer, staggerItem, floatVariants } from '../utils/animations';

// Mock data for featured products
const featuredProducts = [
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
];

const stats = [
  { icon: Users, label: 'Active Users', value: '50K+', color: 'text-blue-500' },
  { icon: Package, label: 'Listings', value: '25K+', color: 'text-green-500' },
  { icon: DollarSign, label: 'Total Sales', value: '$2M+', color: 'text-purple-500' },
  { icon: TrendingUp, label: 'Growth Rate', value: '25%', color: 'text-orange-500' },
];

const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/listing?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <>
      <Head>
        <title>Listaria - Your Ultimate Marketplace</title>
        <meta name="description" content="Buy and sell everything on Listaria. Connect with buyers and sellers in your community." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <Navbar />

        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
                  >
                    Your Ultimate{' '}
                    <span className="gradient-text">Marketplace</span>
                  </motion.h1>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl text-gray-600 leading-relaxed"
                  >
                    Buy and sell everything from cars to electronics, books to vintage items. 
                    Connect with buyers and sellers in your community.
                  </motion.p>
                </div>

                {/* Search Bar */}
                <motion.form
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  onSubmit={handleSearch}
                  className="relative max-w-lg"
                >
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search for anything..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-6 pr-32 py-4 text-lg border border-gray-300 rounded-full focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 shadow-lg"
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300"
                    >
                      Search
                    </motion.button>
                  </div>
                </motion.form>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <AnimatedButton
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight className="w-5 h-5" />}
                    iconPosition="right"
                    animation="bounce"
                  >
                    Start Selling
                  </AnimatedButton>
                  
                  <AnimatedButton
                    variant="outline"
                    size="lg"
                    icon={<Search className="w-5 h-5" />}
                    iconPosition="left"
                  >
                    Browse Items
                  </AnimatedButton>
                </motion.div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8"
                >
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                        className="text-center"
                      >
                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg mb-2 ${stat.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-sm text-gray-600">{stat.label}</p>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </motion.div>

              {/* Right Content - Hero Image */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative"
              >
                <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800"
                    alt="Marketplace Hero"
                    fill
                    className="object-cover"
                    priority
                  />
                  
                  {/* Floating Cards */}
                  <motion.div
                    variants={floatVariants}
                    animate="animate"
                    className="absolute top-8 right-8 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg"
                  >
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">✓</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Verified Seller</p>
                        <p className="text-xs text-gray-600">Trusted by 1000+ users</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    variants={floatVariants}
                    animate="animate"
                    className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg"
                    style={{ animationDelay: '1s' }}
                  >
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">$</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Great Deal</p>
                        <p className="text-xs text-gray-600">Save up to 50%</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Background Elements */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Shop by Category
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Discover amazing items across different categories
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
            >
              {CATEGORIES.map((category, index) => (
                <motion.div key={category.id} variants={staggerItem}>
                  <CategoryCard
                    {...category}
                    itemCount={Math.floor(Math.random() * 1000) + 100}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Featured Products
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Handpicked items that are trending right now
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {featuredProducts.map((product, index) => (
                <motion.div key={product.id} variants={staggerItem}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Link href="/listing">
                <AnimatedButton
                  variant="outline"
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  iconPosition="right"
                >
                  View All Products
                </AnimatedButton>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose Listaria?
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We make buying and selling simple, safe, and enjoyable
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {[
                {
                  icon: Shield,
                  title: 'Secure Transactions',
                  description: 'Your payments are protected with our secure payment system and buyer protection.',
                  color: 'from-green-500 to-emerald-500',
                },
                {
                  icon: Truck,
                  title: 'Fast Delivery',
                  description: 'Get your items delivered quickly with our network of trusted delivery partners.',
                  color: 'from-blue-500 to-cyan-500',
                },
                {
                  icon: Heart,
                  title: 'Community Driven',
                  description: 'Join a community of trusted buyers and sellers who value quality and honesty.',
                  color: 'from-pink-500 to-rose-500',
                },
              ].map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    variants={staggerItem}
                    className="text-center group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} mb-6 group-hover:shadow-lg transition-all duration-300`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl font-bold text-white">
                Ready to Start Selling?
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Join thousands of sellers who are already making money on Listaria. 
                It's free to list your items!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <AnimatedButton
                  variant="secondary"
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  iconPosition="right"
                  animation="glow"
                >
                  List Your First Item
                </AnimatedButton>
                <AnimatedButton
                  variant="outline"
                  size="lg"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  Learn More
                </AnimatedButton>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
