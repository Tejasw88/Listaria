'use client';

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Edit3, 
  Settings, 
  Heart,
  Package,
  ShoppingBag,
  Star,
  MessageCircle,
  Camera,
  Shield,
  Award
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import AnimatedButton from '../components/AnimatedButton';
import { useAuth } from '../lib/AuthContext';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';
import { formatRelativeTime } from '../utils/helpers';

// Mock user data
const mockUser = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  memberSince: '2020',
  rating: 4.8,
  reviewCount: 127,
  isVerified: true,
  bio: 'Passionate about technology and always looking for great deals. I take care of my items and expect the same from others.',
  stats: {
    totalListings: 24,
    soldItems: 18,
    purchasedItems: 32,
    totalEarnings: 15420,
  },
  preferences: {
    notifications: true,
    emailUpdates: true,
    smsUpdates: false,
  },
};

// Mock user's listings
const mockListings = [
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
    status: 'active',
  },
  {
    id: '2',
    title: 'Vintage Camera Collection',
    price: 450,
    images: ['https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500'],
    location: 'San Francisco, CA',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Electronics',
    condition: 'good' as const,
    seller: {
      id: '1',
      name: 'John Doe',
      rating: 4.8,
    },
    isLiked: true,
    views: 89,
    isNegotiable: true,
    status: 'sold',
  },
];

const ProfilePage: React.FC = () => {
  const { user, userProfile, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('listings');
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(mockUser);
  const [listings, setListings] = useState(mockListings);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleEditProfile = () => {
    setIsEditing(!isEditing);
  };

  const handleLike = (listingId: string) => {
    setListings(prev => prev.map(listing => 
      listing.id === listingId ? { ...listing, isLiked: !listing.isLiked } : listing
    ));
  };

  const handleView = (listingId: string) => {
    setListings(prev => prev.map(listing => 
      listing.id === listingId ? { ...listing, views: (listing.views || 0) + 1 } : listing
    ));
  };

  const handleMessage = (listingId: string) => {
    console.log('Open chat for listing:', listingId);
  };

  const tabs = [
    { id: 'listings', label: 'My Listings', count: listings.length },
    { id: 'sold', label: 'Sold Items', count: listings.filter(l => l.status === 'sold').length },
    { id: 'purchased', label: 'Purchased', count: 0 },
    { id: 'favorites', label: 'Favorites', count: 0 },
  ];

  return (
    <>
      <Head>
        <title>Profile - Listaria</title>
        <meta name="description" content="Manage your Listaria profile and listings" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8"
          >
            {/* Cover Photo */}
            <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative">
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-4 right-4">
                <AnimatedButton
                  onClick={handleEditProfile}
                  variant="outline"
                  size="sm"
                  icon={<Camera className="w-4 h-4" />}
                  iconPosition="left"
                  className="bg-white/90 text-gray-700 hover:bg-white"
                >
                  Edit Cover
                </AnimatedButton>
              </div>
            </div>

            {/* Profile Info */}
            <div className="px-6 pb-6 -mt-16 relative">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-end space-x-4">
                  <div className="relative">
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      width={120}
                      height={120}
                      className="rounded-full border-4 border-white shadow-lg"
                    />
                    <button className="absolute bottom-2 right-2 p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="pb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>
                      {profile.isVerified && (
                        <div className="flex items-center space-x-1 text-blue-600">
                          <Shield className="w-5 h-5" />
                          <span className="text-sm font-medium">Verified</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="font-medium">{profile.rating}</span>
                        <span>({profile.reviewCount} reviews)</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>Member since {profile.memberSince}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2 mt-4 sm:mt-0">
                  <AnimatedButton
                    onClick={handleEditProfile}
                    variant="outline"
                    size="sm"
                    icon={<Edit3 className="w-4 h-4" />}
                    iconPosition="left"
                  >
                    Edit Profile
                  </AnimatedButton>
                  <AnimatedButton
                    variant="outline"
                    size="sm"
                    icon={<Settings className="w-4 h-4" />}
                    iconPosition="left"
                  >
                    Settings
                  </AnimatedButton>
                </div>
              </div>

              {/* Bio */}
              <div className="mt-6">
                <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
              </div>

              {/* Contact Info */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">{profile.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{profile.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{profile.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            {[
              { label: 'Total Listings', value: profile.stats.totalListings, icon: Package, color: 'blue' },
              { label: 'Sold Items', value: profile.stats.soldItems, icon: Award, color: 'green' },
              { label: 'Purchased', value: profile.stats.purchasedItems, icon: ShoppingBag, color: 'purple' },
              { label: 'Total Earnings', value: `$${profile.stats.totalEarnings.toLocaleString()}`, icon: Star, color: 'yellow' },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6 text-center"
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-${stat.color}-100 text-${stat.color}-600 mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg mb-8"
          >
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      activeTab === tab.id
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'listings' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">My Listings</h3>
                    <AnimatedButton
                      variant="primary"
                      size="sm"
                      icon={<Package className="w-4 h-4" />}
                      iconPosition="left"
                    >
                      Add New Listing
                    </AnimatedButton>
                  </div>

                  <motion.div
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  >
                    {listings.map((listing, index) => (
                      <motion.div key={listing.id} variants={staggerItem}>
                        <ProductCard
                          product={listing}
                          onLike={handleLike}
                          onView={handleView}
                          onMessage={handleMessage}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              )}

              {activeTab === 'sold' && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Sold Items</h3>
                  <motion.div
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  >
                    {listings.filter(l => l.status === 'sold').map((listing, index) => (
                      <motion.div key={listing.id} variants={staggerItem}>
                        <ProductCard
                          product={listing}
                          onLike={handleLike}
                          onView={handleView}
                          onMessage={handleMessage}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              )}

              {activeTab === 'purchased' && (
                <div className="text-center py-12">
                  <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No purchased items yet</h3>
                  <p className="text-gray-600 mb-6">Items you buy will appear here</p>
                  <AnimatedButton variant="primary">
                    Start Shopping
                  </AnimatedButton>
                </div>
              )}

              {activeTab === 'favorites' && (
                <div className="text-center py-12">
                  <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No favorites yet</h3>
                  <p className="text-gray-600 mb-6">Items you like will appear here</p>
                  <AnimatedButton variant="primary">
                    Browse Items
                  </AnimatedButton>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default ProfilePage;
