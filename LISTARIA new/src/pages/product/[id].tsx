'use client';

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Share2, 
  Flag, 
  MapPin, 
  Clock, 
  Star, 
  MessageCircle,
  Phone,
  Shield,
  Truck,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Eye,
  ThumbsUp
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBox from '@/components/ChatBox';
import AnimatedButton from '@/components/AnimatedButton';
import { fadeInUp, slideInFromLeft, slideInFromRight, scaleIn } from '@/utils/animations';
import { formatCurrency, formatRelativeTime } from '@/utils/helpers';

// Mock product data
const mockProduct = {
  id: '1',
  title: 'MacBook Pro 16" M2 Max - Like New',
  price: 2499,
  originalPrice: 2999,
  images: [
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800',
  ],
  location: 'San Francisco, CA',
  createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  category: 'Electronics',
  condition: 'like-new',
  description: `This MacBook Pro 16" with M2 Max chip is in excellent condition and has been barely used. It comes with all original accessories including the charger, box, and documentation.

Key Features:
• 16-inch Liquid Retina XDR display
• M2 Max chip with 12-core CPU and 38-core GPU
• 32GB unified memory
• 1TB SSD storage
• 140W USB-C Power Adapter
• Backlit Magic Keyboard with Touch ID
• Force Touch trackpad

The laptop has been kept in a smoke-free environment and has no scratches or dents. Battery health is at 98% and it still has AppleCare+ coverage until 2025.

Perfect for professionals, developers, or anyone who needs serious computing power.`,
  seller: {
    id: '1',
    name: 'John Doe',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    rating: 4.8,
    reviewCount: 127,
    memberSince: '2020',
    isVerified: true,
    responseTime: 'Usually responds within 1 hour',
  },
  isLiked: false,
  views: 124,
  isNegotiable: true,
  tags: ['Electronics', 'Laptop', 'Apple', 'MacBook', 'M2 Max'],
  specifications: {
    'Brand': 'Apple',
    'Model': 'MacBook Pro 16"',
    'Year': '2023',
    'Processor': 'M2 Max',
    'Memory': '32GB',
    'Storage': '1TB SSD',
    'Color': 'Space Gray',
    'Condition': 'Like New',
  },
  shipping: {
    available: true,
    cost: 25,
    estimatedDays: '2-3 business days',
  },
  warranty: {
    available: true,
    duration: '1 year',
    type: 'AppleCare+',
  },
};

const ProductPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(mockProduct);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(product.isLiked);
  const [showChat, setShowChat] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedSpec, setSelectedSpec] = useState<string | null>(null);

  useEffect(() => {
    // In a real app, you would fetch the product data based on the ID
    // For now, we'll use the mock data
    setProduct(mockProduct);
  }, [id]);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setProduct(prev => ({ ...prev, isLiked: !isLiked }));
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.title,
          text: product.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleReport = () => {
    // Handle report functionality
    console.log('Report product:', product.id);
  };

  const handleMessage = () => {
    setShowChat(true);
  };

  const handleBuyNow = () => {
    router.push(`/payment?product=${product.id}&quantity=${quantity}`);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const getConditionColor = (condition: string) => {
    const colors = {
      new: 'bg-green-100 text-green-800',
      'like-new': 'bg-blue-100 text-blue-800',
      good: 'bg-yellow-100 text-yellow-800',
      fair: 'bg-orange-100 text-orange-800',
      poor: 'bg-red-100 text-red-800',
    };
    return colors[condition as keyof typeof colors] || colors.good;
  };

  return (
    <>
      <Head>
        <title>{product.title} - Listaria</title>
        <meta name="description" content={product.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => router.back()}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to listings</span>
          </motion.button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Images */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-lg">
                <Image
                  src={product.images[currentImageIndex]}
                  alt={product.title}
                  fill
                  className="object-cover"
                  priority
                />
                
                {/* Navigation Arrows */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/80 rounded-full shadow-lg hover:bg-white transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/80 rounded-full shadow-lg hover:bg-white transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {product.images.length}
                </div>
              </div>

              {/* Thumbnail Images */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        index === currentImageIndex 
                          ? 'border-blue-500' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${product.title} ${index + 1}`}
                        width={100}
                        height={100}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Header */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <h1 className="text-3xl font-bold text-gray-900 leading-tight">
                    {product.title}
                  </h1>
                  <div className="flex items-center space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleLike}
                      className={`p-2 rounded-full transition-colors ${
                        isLiked 
                          ? 'bg-red-500 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleShare}
                      className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                    >
                      <Share2 className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleReport}
                      className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                    >
                      <Flag className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-4">
                  <span className="text-4xl font-bold text-gray-900">
                    {formatCurrency(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xl text-gray-500 line-through">
                      {formatCurrency(product.originalPrice)}
                    </span>
                  )}
                  {product.isNegotiable && (
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      Negotiable
                    </span>
                  )}
                </div>

                {/* Condition and Category */}
                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getConditionColor(product.condition)}`}>
                    {product.condition.replace('-', ' ')}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                    {product.category}
                  </span>
                </div>

                {/* Stats */}
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{product.views} views</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>Posted {formatRelativeTime(product.createdAt)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{product.location}</span>
                  </div>
                </div>
              </div>

              {/* Seller Info */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Image
                      src={product.seller.avatar || '/default-avatar.png'}
                      alt={product.seller.name}
                      width={60}
                      height={60}
                      className="rounded-full"
                    />
                    {product.seller.isVerified && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <Shield className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {product.seller.name}
                      </h3>
                      {product.seller.isVerified && (
                        <span className="text-xs text-blue-600 font-medium">Verified</span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">{product.seller.rating}</span>
                        <span className="text-sm text-gray-500">({product.seller.reviewCount} reviews)</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Member since {product.seller.memberSince} • {product.seller.responseTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-700">Quantity:</label>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value))}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {[1, 2, 3, 4, 5].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <AnimatedButton
                    onClick={handleMessage}
                    variant="outline"
                    size="lg"
                    icon={<MessageCircle className="w-5 h-5" />}
                    iconPosition="left"
                    fullWidth
                  >
                    Message Seller
                  </AnimatedButton>
                  <AnimatedButton
                    onClick={handleBuyNow}
                    variant="primary"
                    size="lg"
                    icon={<Truck className="w-5 h-5" />}
                    iconPosition="left"
                    fullWidth
                    animation="glow"
                  >
                    Buy Now
                  </AnimatedButton>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {product.shipping.available && (
                  <div className="flex items-center space-x-2 p-3 bg-green-50 rounded-lg">
                    <Truck className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium text-green-900">Free Shipping</p>
                      <p className="text-xs text-green-600">{product.shipping.estimatedDays}</p>
                    </div>
                  </div>
                )}
                {product.warranty.available && (
                  <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-blue-900">Warranty</p>
                      <p className="text-xs text-blue-600">{product.warranty.duration}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center space-x-2 p-3 bg-purple-50 rounded-lg">
                  <ThumbsUp className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm font-medium text-purple-900">Buyer Protection</p>
                    <p className="text-xs text-purple-600">Secure payment</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Product Details Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-12"
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  {['Description', 'Specifications', 'Reviews'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setSelectedSpec(tab)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        selectedSpec === tab
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {selectedSpec === 'Description' && (
                  <div className="prose max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {product.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedSpec === 'Specifications' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                        <span className="font-medium text-gray-900">{key}</span>
                        <span className="text-gray-700">{value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {selectedSpec === 'Reviews' && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-900 mb-2">
                        {product.seller.rating}
                      </div>
                      <div className="flex items-center justify-center space-x-1 mb-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-5 h-5 ${
                              star <= Math.floor(product.seller.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-600">
                        Based on {product.seller.reviewCount} reviews
                      </p>
                    </div>
                    {/* Reviews would be loaded here */}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <Footer />

        {/* Chat Box */}
        <ChatBox
          isOpen={showChat}
          onClose={() => setShowChat(false)}
          onMinimize={() => setIsMinimized(true)}
          onMaximize={() => setIsMinimized(false)}
          isMinimized={isMinimized}
          recipient={product.seller}
          currentUser={{
            id: 'current-user',
            name: 'You',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
            isOnline: true,
          }}
          messages={[]}
          onSendMessage={(message) => console.log('Send message:', message)}
        />
      </div>
    </>
  );
};

export default ProductPage;
