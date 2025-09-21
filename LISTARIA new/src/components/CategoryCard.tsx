'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { hoverLift, cardVariants } from '../utils/animations';

interface CategoryCardProps {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  href: string;
  itemCount?: number;
  className?: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  id,
  name,
  icon,
  description,
  color,
  href,
  itemCount = 0,
  className = '',
}) => {
  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      whileInView="animate"
      whileHover="hover"
      viewport={{ once: true }}
      className={`group relative overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 ${className}`}
    >
      <Link href={href}>
        <div className="p-6">
          {/* Icon and Gradient Background */}
          <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-r ${color} mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
            <span className="text-3xl">{icon}</span>
            
            {/* Animated overlay */}
            <motion.div
              className="absolute inset-0 bg-white/20 rounded-2xl"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
              {name}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {description}
            </p>
            
            {/* Item Count */}
            {itemCount > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {itemCount.toLocaleString()} items
                </span>
                <motion.div
                  className="text-blue-500 group-hover:text-blue-600"
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </div>
            )}
          </div>

          {/* Hover Effect Overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          />

          {/* Animated Border */}
          <motion.div
            className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-blue-200 transition-colors duration-300"
            whileHover={{
              borderColor: 'rgba(59, 130, 246, 0.2)',
            }}
          />
        </div>
      </Link>

      {/* Floating particles effect on hover */}
      <motion.div
        className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100"
        animate={{
          y: [0, -10, 0],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 0.2,
        }}
      />
      <motion.div
        className="absolute top-8 right-6 w-1 h-1 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100"
        animate={{
          y: [0, -8, 0],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 0.4,
        }}
      />
      <motion.div
        className="absolute top-12 right-8 w-1.5 h-1.5 bg-pink-400 rounded-full opacity-0 group-hover:opacity-100"
        animate={{
          y: [0, -6, 0],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 0.6,
        }}
      />
    </motion.div>
  );
};

export default CategoryCard;
