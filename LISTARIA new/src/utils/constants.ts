// App Constants
export const APP_NAME = 'Listaria';
export const APP_DESCRIPTION = 'Your ultimate marketplace for buying and selling everything';

// API Endpoints
export const API_BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

// Categories
export const CATEGORIES = [
  {
    id: 'cars',
    name: 'Cars',
    icon: '🚗',
    description: 'Buy and sell vehicles',
    color: 'from-blue-500 to-cyan-500',
    href: '/categories/cars'
  },
  {
    id: 'devices',
    name: 'Devices',
    icon: '📱',
    description: 'Electronics and gadgets',
    color: 'from-purple-500 to-pink-500',
    href: '/categories/devices'
  },
  {
    id: 'thrifting',
    name: 'Thrifting',
    icon: '👕',
    description: 'Vintage and second-hand items',
    color: 'from-green-500 to-teal-500',
    href: '/categories/thrifting'
  },
  {
    id: 'electronics',
    name: 'Electronics',
    icon: '💻',
    description: 'Tech and electronic devices',
    color: 'from-orange-500 to-red-500',
    href: '/categories/electronics'
  },
  {
    id: 'books',
    name: 'Books',
    icon: '📚',
    description: 'Books and educational materials',
    color: 'from-indigo-500 to-purple-500',
    href: '/categories/books'
  }
];

// User Roles
export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
  MODERATOR: 'moderator'
} as const;

// Product Status
export const PRODUCT_STATUS = {
  ACTIVE: 'active',
  SOLD: 'sold',
  PENDING: 'pending',
  DRAFT: 'draft'
} as const;

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
} as const;

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded'
} as const;

// Animation Durations
export const ANIMATION_DURATION = {
  FAST: 0.2,
  NORMAL: 0.3,
  SLOW: 0.5
} as const;

// Breakpoints
export const BREAKPOINTS = {
  SM: '640px',
  MD: '768px',
  LG: '1024px',
  XL: '1280px',
  '2XL': '1536px'
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 50
} as const;

// File Upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  MAX_FILES: 5
} as const;

// Chat
export const CHAT = {
  MESSAGE_TYPES: {
    TEXT: 'text',
    IMAGE: 'image',
    SYSTEM: 'system'
  },
  TYPING_INDICATOR_TIMEOUT: 3000
} as const;

// Admin
export const ADMIN_PAGES = [
  {
    name: 'Dashboard',
    href: '/admin',
    icon: '📊'
  },
  {
    name: 'Users',
    href: '/admin/users',
    icon: '👥'
  },
  {
    name: 'Listings',
    href: '/admin/listings',
    icon: '📦'
  },
  {
    name: 'Analytics',
    href: '/admin/analytics',
    icon: '📈'
  },
  {
    name: 'Settings',
    href: '/admin/settings',
    icon: '⚙️'
  }
] as const;
