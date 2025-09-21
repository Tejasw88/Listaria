'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Eye, 
  MessageCircle, 
  MapPin, 
  Clock,
  Star,
  MoreVertical
} from 'lucide-react';
import { formatCurrency, formatRelativeTime } from '../utils/helpers';
import { cardVariants, hoverLift } from '../utils/animations';

interface Product {
  id: string;
  title: string;
  price: number;
  images: string[];
  location: string;
  createdAt: string;
  category: string;
  condition: 'new' | 'like-new' | 'good' | 'fair' | 'poor';
  seller: {
    id: string;
    name: string;
    avatar?: string;
    rating: number;
  };
  isLiked?: boolean;
  views?: number;
  isNegotiable?: boolean;
}

interface ProductCardProps {
  product: Product;
  className?: string;
  onLike?: (productId: string) => void;
  onView?: (productId: string) => void;
  onMessage?: (productId: string) => void;
  showActions?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  className = '',
  onLike,
  onView,
  onMessage,
  showActions = true,
}) => {
  const [isLiked, setIsLiked] = useState(product.isLiked || false);
  const [imageError, setImageError] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
    onLike?.(product.id);
  };

  const handleView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onView?.(product.id);
  };

  const handleMessage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onMessage?.(product.id);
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
    <motion.div
      variants={cardVariants}
      initial="initial"
      whileInView="animate"
      whileHover="hover"
      viewport={{ once: true }}
      className={`group relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${className}`}
    >
      <Link href={`/product/${product.id}`}>
        <div className="relative">
          {/* Image Container */}
          <div className="relative h-48 w-full overflow-hidden">
            {!imageError && product.images?.[0] ? (
              <Image
                src={product.images[0]}
                alt={product.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <span className="text-4xl text-gray-400">📦</span>
              </div>
            )}

            {/* Overlay Actions */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleView}
                  className="p-2 bg-white/90 rounded-full text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </motion.button>
                {showActions && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleMessage}
                    className="p-2 bg-white/90 rounded-full text-gray-700 hover:text-green-600 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </motion.button>
                )}
              </div>
            </div>

            {/* Top Right Actions */}
            <div className="absolute top-3 right-3 flex flex-col space-y-2">
              {showActions && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleLike}
                  className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                    isLiked
                      ? 'bg-red-500 text-white'
                      : 'bg-white/80 text-gray-700 hover:bg-red-500 hover:text-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                </motion.button>
              )}
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-white/80 rounded-full text-gray-700 hover:bg-gray-100 transition-colors backdrop-blur-sm"
              >
                <MoreVertical className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Condition Badge */}
            <div className="absolute top-3 left-3">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getConditionColor(product.condition)}`}>
                {product.condition.replace('-', ' ')}
              </span>
            </div>

            {/* Negotiable Badge */}
            {product.isNegotiable && (
              <div className="absolute bottom-3 left-3">
                <span className="px-2 py-1 bg-blue-500 text-white rounded-full text-xs font-medium">
                  Negotiable
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Price and Category */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-gray-900">
                  {formatCurrency(product.price)}
                </span>
                {product.isNegotiable && (
                  <span className="text-sm text-gray-500">or best offer</span>
                )}
              </div>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                {product.category}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
              {product.title}
            </h3>

            {/* Seller Info */}
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                {product.seller.avatar ? (
                  <Image
                    src={product.seller.avatar}
                    alt={product.seller.name}
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                ) : (
                  <span className="text-white text-xs font-semibold">
                    {product.seller.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {product.seller.name}
                </p>
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                  <span className="text-xs text-gray-500">
                    {product.seller.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </div>

            {/* Location and Time */}
            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span className="truncate">{product.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{formatRelativeTime(product.createdAt)}</span>
              </div>
            </div>

            {/* Views Count */}
            {product.views && (
              <div className="mt-2 text-xs text-gray-400">
                {product.views} views
              </div>
            )}
          </div>
        </div>
      </Link>

      {/* Hover Effect Overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      />

      {/* Animated Border */}
      <motion.div
        className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-blue-200 transition-colors duration-300 pointer-events-none"
        whileHover={{
          borderColor: 'rgba(59, 130, 246, 0.2)',
        }}
      />
    </motion.div>
  );
};

export default ProductCard;
