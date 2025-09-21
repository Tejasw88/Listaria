'use client';

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { 
  Car, 
  Fuel, 
  Gauge, 
  Calendar, 
  MapPin, 
  Star,
  Filter,
  SortAsc,
  Grid,
  List
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import AnimatedButton from '@/components/AnimatedButton';
import { fadeInUp, staggerContainer, staggerItem } from '@/utils/animations';
import { formatCurrency, formatRelativeTime } from '@/utils/helpers';

// Mock car data
const mockCars = [
  {
    id: '1',
    title: 'Tesla Model 3 - 2022',
    price: 45000,
    images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500'],
    location: 'Los Angeles, CA',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Cars',
    condition: 'like-new' as const,
    seller: {
      id: '1',
      name: 'Mike Johnson',
      rating: 4.7,
    },
    isLiked: false,
    views: 256,
    isNegotiable: true,
    specifications: {
      year: '2022',
      make: 'Tesla',
      model: 'Model 3',
      mileage: '15,000',
      fuelType: 'Electric',
      transmission: 'Automatic',
      color: 'Pearl White',
    },
  },
  {
    id: '2',
    title: 'BMW X5 - 2021',
    price: 52000,
    images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500'],
    location: 'Miami, FL',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Cars',
    condition: 'good' as const,
    seller: {
      id: '2',
      name: 'Sarah Wilson',
      rating: 4.9,
    },
    isLiked: true,
    views: 189,
    isNegotiable: true,
    specifications: {
      year: '2021',
      make: 'BMW',
      model: 'X5',
      mileage: '28,000',
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      color: 'Black',
    },
  },
  {
    id: '3',
    title: 'Honda Civic - 2020',
    price: 22000,
    images: ['https://images.unsplash.com/photo-1558618047-7c8c971af9a0?w=500'],
    location: 'Chicago, IL',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Cars',
    condition: 'good' as const,
    seller: {
      id: '3',
      name: 'David Chen',
      rating: 4.6,
    },
    isLiked: false,
    views: 142,
    isNegotiable: false,
    specifications: {
      year: '2020',
      make: 'Honda',
      model: 'Civic',
      mileage: '35,000',
      fuelType: 'Gasoline',
      transmission: 'Manual',
      color: 'Silver',
    },
  },
  {
    id: '4',
    title: 'Audi A4 - 2023',
    price: 38000,
    images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=500'],
    location: 'Seattle, WA',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Cars',
    condition: 'like-new' as const,
    seller: {
      id: '4',
      name: 'Emma Davis',
      rating: 4.8,
    },
    isLiked: false,
    views: 203,
    isNegotiable: true,
    specifications: {
      year: '2023',
      make: 'Audi',
      model: 'A4',
      mileage: '8,000',
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      color: 'Blue',
    },
  },
];

const CarsPage: React.FC = () => {
  const [cars, setCars] = useState(mockCars);
  const [filteredCars, setFilteredCars] = useState(mockCars);
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState({
    year: '',
    make: '',
    priceRange: [0, 100000],
    fuelType: '',
    transmission: '',
  });

  useEffect(() => {
    // Apply filters
    let filtered = cars;

    if (filters.year) {
      filtered = filtered.filter(car => car.specifications.year === filters.year);
    }
    if (filters.make) {
      filtered = filtered.filter(car => car.specifications.make === filters.make);
    }
    if (filters.fuelType) {
      filtered = filtered.filter(car => car.specifications.fuelType === filters.fuelType);
    }
    if (filters.transmission) {
      filtered = filtered.filter(car => car.specifications.transmission === filters.transmission);
    }
    filtered = filtered.filter(car => 
      car.price >= filters.priceRange[0] && car.price <= filters.priceRange[1]
    );

    // Sort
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
        case 'mileage-low':
          return parseInt(a.specifications.mileage.replace(/,/g, '')) - parseInt(b.specifications.mileage.replace(/,/g, ''));
        case 'mileage-high':
          return parseInt(b.specifications.mileage.replace(/,/g, '')) - parseInt(a.specifications.mileage.replace(/,/g, ''));
        default:
          return 0;
      }
    });

    setFilteredCars(filtered);
  }, [cars, filters, sortBy]);

  const handleLike = (carId: string) => {
    setCars(prev => prev.map(car => 
      car.id === carId ? { ...car, isLiked: !car.isLiked } : car
    ));
  };

  const handleView = (carId: string) => {
    setCars(prev => prev.map(car => 
      car.id === carId ? { ...car, views: (car.views || 0) + 1 } : car
    ));
  };

  const handleMessage = (carId: string) => {
    console.log('Open chat for car:', carId);
  };

  const makes = [...new Set(cars.map(car => car.specifications.make))];
  const years = [...new Set(cars.map(car => car.specifications.year))].sort((a, b) => b.localeCompare(a));
  const fuelTypes = [...new Set(cars.map(car => car.specifications.fuelType))];
  const transmissions = [...new Set(cars.map(car => car.specifications.transmission))];

  return (
    <>
      <Head>
        <title>Cars for Sale - Listaria</title>
        <meta name="description" content="Find the perfect car for sale on Listaria. Browse thousands of vehicles from trusted sellers." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Navbar />

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="flex items-center justify-center space-x-3 mb-6">
                <Car className="w-12 h-12" />
                <h1 className="text-5xl font-bold">Cars for Sale</h1>
              </div>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Find your perfect car from thousands of listings. From luxury sedans to reliable family cars.
              </p>
            </motion.div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:w-64"
            >
              <div className="bg-white rounded-xl shadow-lg p-6 space-y-6 sticky top-8">
                <h3 className="text-lg font-semibold text-gray-900">Filters</h3>

                {/* Year */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Year
                  </label>
                  <select
                    value={filters.year}
                    onChange={(e) => setFilters(prev => ({ ...prev, year: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Years</option>
                    {years.map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                {/* Make */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Make
                  </label>
                  <select
                    value={filters.make}
                    onChange={(e) => setFilters(prev => ({ ...prev, make: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Makes</option>
                    {makes.map(make => (
                      <option key={make} value={make}>{make}</option>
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
                        value={filters.priceRange[0]}
                        onChange={(e) => setFilters(prev => ({ 
                          ...prev, 
                          priceRange: [parseInt(e.target.value) || 0, prev.priceRange[1]] 
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.priceRange[1]}
                        onChange={(e) => setFilters(prev => ({ 
                          ...prev, 
                          priceRange: [prev.priceRange[0], parseInt(e.target.value) || 100000] 
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div className="text-sm text-gray-500">
                      ${filters.priceRange[0].toLocaleString()} - ${filters.priceRange[1].toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Fuel Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fuel Type
                  </label>
                  <select
                    value={filters.fuelType}
                    onChange={(e) => setFilters(prev => ({ ...prev, fuelType: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Fuel Types</option>
                    {fuelTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Transmission */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transmission
                  </label>
                  <select
                    value={filters.transmission}
                    onChange={(e) => setFilters(prev => ({ ...prev, transmission: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Transmissions</option>
                    {transmissions.map(trans => (
                      <option key={trans} value={trans}>{trans}</option>
                    ))}
                  </select>
                </div>

                {/* Clear Filters */}
                <AnimatedButton
                  onClick={() => setFilters({
                    year: '',
                    make: '',
                    priceRange: [0, 100000],
                    fuelType: '',
                    transmission: '',
                  })}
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
                    <span className="text-sm text-gray-600">
                      {filteredCars.length} cars found
                    </span>
                  </div>

                  <div className="flex items-center space-x-4">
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

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="mileage-low">Mileage: Low to High</option>
                      <option value="mileage-high">Mileage: High to Low</option>
                    </select>
                  </div>
                </div>
              </motion.div>

              {/* Cars Grid */}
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
                {filteredCars.map((car, index) => (
                  <motion.div key={car.id} variants={staggerItem}>
                    <ProductCard
                      product={car}
                      onLike={handleLike}
                      onView={handleView}
                      onMessage={handleMessage}
                      className={viewMode === 'list' ? 'flex flex-row' : ''}
                    />
                  </motion.div>
                ))}
              </motion.div>

              {/* No Results */}
              {filteredCars.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Car className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No cars found
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Try adjusting your search or filter criteria
                  </p>
                  <AnimatedButton
                    onClick={() => setFilters({
                      year: '',
                      make: '',
                      priceRange: [0, 100000],
                      fuelType: '',
                      transmission: '',
                    })}
                    variant="primary"
                  >
                    Clear Filters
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

export default CarsPage;
