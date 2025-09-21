'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { 
  Package, 
  Truck, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Circle,
  Phone,
  MessageCircle,
  Star,
  Calendar,
  CreditCard,
  Shield
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedButton from '@/components/AnimatedButton';
import { fadeInUp, staggerContainer, staggerItem } from '@/utils/animations';
import { formatCurrency, formatRelativeTime } from '@/utils/helpers';

// Mock order data
const mockOrders = [
  {
    id: 'ORD-001',
    status: 'delivered',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    deliveredAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    total: 2499,
    items: [
      {
        id: '1',
        title: 'MacBook Pro 16" M2 Max - Like New',
        price: 2499,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100',
        quantity: 1,
      },
    ],
    seller: {
      id: '1',
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      rating: 4.8,
    },
    shipping: {
      method: 'Standard Shipping',
      trackingNumber: 'TRK123456789',
      carrier: 'FedEx',
      estimatedDelivery: '2-3 business days',
      address: {
        street: '123 Main St',
        city: 'San Francisco',
        state: 'CA',
        zip: '94102',
        country: 'USA',
      },
    },
    payment: {
      method: 'Credit Card',
      last4: '4242',
      status: 'completed',
    },
  },
  {
    id: 'ORD-002',
    status: 'shipped',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    shippedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    total: 89,
    items: [
      {
        id: '2',
        title: 'Vintage Leather Jacket - Excellent Condition',
        price: 89,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100',
        quantity: 1,
      },
    ],
    seller: {
      id: '2',
      name: 'Sarah Smith',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
      rating: 4.9,
    },
    shipping: {
      method: 'Express Shipping',
      trackingNumber: 'TRK987654321',
      carrier: 'UPS',
      estimatedDelivery: '1-2 business days',
      address: {
        street: '456 Oak Ave',
        city: 'San Francisco',
        state: 'CA',
        zip: '94102',
        country: 'USA',
      },
    },
    payment: {
      method: 'PayPal',
      last4: '1234',
      status: 'completed',
    },
  },
  {
    id: 'ORD-003',
    status: 'pending',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    total: 1099,
    items: [
      {
        id: '3',
        title: 'iPhone 14 Pro Max - Brand New',
        price: 1099,
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=100',
        quantity: 1,
      },
    ],
    seller: {
      id: '3',
      name: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      rating: 4.9,
    },
    shipping: {
      method: 'Standard Shipping',
      trackingNumber: null,
      carrier: 'USPS',
      estimatedDelivery: '3-5 business days',
      address: {
        street: '789 Pine St',
        city: 'San Francisco',
        state: 'CA',
        zip: '94102',
        country: 'USA',
      },
    },
    payment: {
      method: 'Credit Card',
      last4: '5678',
      status: 'pending',
    },
  },
];

const DeliveryPage: React.FC = () => {
  const [orders, setOrders] = useState(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'text-yellow-600 bg-yellow-100',
      shipped: 'text-blue-600 bg-blue-100',
      delivered: 'text-green-600 bg-green-100',
      cancelled: 'text-red-600 bg-red-100',
    };
    return colors[status as keyof typeof colors] || colors.pending;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'shipped':
        return <Truck className="w-4 h-4" />;
      case 'delivered':
        return <CheckCircle className="w-4 h-4" />;
      case 'cancelled':
        return <Circle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getTrackingSteps = (order: any) => {
    const steps = [
      { id: 'ordered', label: 'Order Placed', completed: true },
      { id: 'confirmed', label: 'Order Confirmed', completed: order.status !== 'pending' },
      { id: 'shipped', label: 'Shipped', completed: order.status === 'shipped' || order.status === 'delivered' },
      { id: 'delivered', label: 'Delivered', completed: order.status === 'delivered' },
    ];
    return steps;
  };

  return (
    <>
      <Head>
        <title>Orders & Delivery - Listaria</title>
        <meta name="description" content="Track your orders and delivery status on Listaria" />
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Orders & Delivery</h1>
            <p className="text-gray-600">Track your orders and manage deliveries</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Orders List */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-4"
              >
                {orders.map((order, index) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.1 }}
                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Package className="w-6 h-6 text-gray-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">Order #{order.id}</h3>
                          <p className="text-sm text-gray-600">
                            Placed {formatRelativeTime(order.createdAt)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          <span className="capitalize">{order.status}</span>
                        </span>
                        <AnimatedButton
                          onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                          variant="outline"
                          size="sm"
                        >
                          {selectedOrder === order.id ? 'Hide Details' : 'View Details'}
                        </AnimatedButton>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{item.title}</h4>
                            <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">{formatCurrency(item.price)}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Total */}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <CreditCard className="w-4 h-4" />
                          <span>{order.payment.method} •••• {order.payment.last4}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Truck className="w-4 h-4" />
                          <span>{order.shipping.method}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">Total: {formatCurrency(order.total)}</p>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {selectedOrder === order.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 pt-6 border-t border-gray-200"
                      >
                        {/* Tracking Steps */}
                        <div className="mb-6">
                          <h4 className="font-semibold text-gray-900 mb-4">Order Progress</h4>
                          <div className="space-y-3">
                            {getTrackingSteps(order).map((step, stepIndex) => (
                              <div key={step.id} className="flex items-center space-x-3">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                  step.completed ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
                                }`}>
                                  {step.completed ? (
                                    <CheckCircle className="w-4 h-4" />
                                  ) : (
                                    <Circle className="w-4 h-4" />
                                  )}
                                </div>
                                <span className={`text-sm ${
                                  step.completed ? 'text-gray-900 font-medium' : 'text-gray-600'
                                }`}>
                                  {step.label}
                                </span>
                                {step.id === 'shipped' && order.shipping.trackingNumber && (
                                  <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">
                                    {order.shipping.trackingNumber}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="mb-6">
                          <h4 className="font-semibold text-gray-900 mb-2">Shipping Address</h4>
                          <div className="text-sm text-gray-600">
                            <p>{order.shipping.address.street}</p>
                            <p>{order.shipping.address.city}, {order.shipping.address.state} {order.shipping.address.zip}</p>
                            <p>{order.shipping.address.country}</p>
                          </div>
                        </div>

                        {/* Seller Info */}
                        <div className="mb-6">
                          <h4 className="font-semibold text-gray-900 mb-2">Seller</h4>
                          <div className="flex items-center space-x-3">
                            <img
                              src={order.seller.avatar}
                              alt={order.seller.name}
                              className="w-10 h-10 rounded-full"
                            />
                            <div>
                              <p className="font-medium text-gray-900">{order.seller.name}</p>
                              <div className="flex items-center space-x-1">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span className="text-sm text-gray-600">{order.seller.rating}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex space-x-3">
                          <AnimatedButton
                            variant="outline"
                            size="sm"
                            icon={<MessageCircle className="w-4 h-4" />}
                            iconPosition="left"
                          >
                            Contact Seller
                          </AnimatedButton>
                          {order.shipping.trackingNumber && (
                            <AnimatedButton
                              variant="primary"
                              size="sm"
                              icon={<Truck className="w-4 h-4" />}
                              iconPosition="left"
                            >
                              Track Package
                            </AnimatedButton>
                          )}
                          {order.status === 'delivered' && (
                            <AnimatedButton
                              variant="secondary"
                              size="sm"
                              icon={<Star className="w-4 h-4" />}
                              iconPosition="left"
                            >
                              Leave Review
                            </AnimatedButton>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Orders</span>
                    <span className="font-semibold">{orders.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivered</span>
                    <span className="font-semibold text-green-600">
                      {orders.filter(o => o.status === 'delivered').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">In Transit</span>
                    <span className="font-semibold text-blue-600">
                      {orders.filter(o => o.status === 'shipped').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pending</span>
                    <span className="font-semibold text-yellow-600">
                      {orders.filter(o => o.status === 'pending').length}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Support */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="font-semibold text-gray-900 mb-4">Need Help?</h3>
                <div className="space-y-3">
                  <AnimatedButton
                    variant="outline"
                    size="sm"
                    fullWidth
                    icon={<Phone className="w-4 h-4" />}
                    iconPosition="left"
                  >
                    Contact Support
                  </AnimatedButton>
                  <AnimatedButton
                    variant="outline"
                    size="sm"
                    fullWidth
                    icon={<MessageCircle className="w-4 h-4" />}
                    iconPosition="left"
                  >
                    Live Chat
                  </AnimatedButton>
                  <AnimatedButton
                    variant="outline"
                    size="sm"
                    fullWidth
                    icon={<Shield className="w-4 h-4" />}
                    iconPosition="left"
                  >
                    Buyer Protection
                  </AnimatedButton>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default DeliveryPage;
