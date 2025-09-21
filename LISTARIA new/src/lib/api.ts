import { API_BASE_URL } from '@/utils/constants';

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Generic API call function
export const apiCall = async <T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API call failed');
    }

    return {
      success: true,
      data: data.data || data,
      message: data.message,
    };
  } catch (error) {
    console.error('API call error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
};

// Auth API calls
export const authApi = {
  getCurrentUser: () => apiCall('/api/auth/me'),
  signIn: (email: string, password: string) =>
    apiCall('/api/auth/signin', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  signUp: (email: string, password: string, name: string) =>
    apiCall('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),
  signOut: () => apiCall('/api/auth/signout', { method: 'POST' }),
  resetPassword: (email: string) =>
    apiCall('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
};

// Users API calls
export const usersApi = {
  getUsers: (page = 1, limit = 10, search = '') =>
    apiCall(`/api/users?page=${page}&limit=${limit}&search=${search}`),
  getUser: (id: string) => apiCall(`/api/users/${id}`),
  updateUser: (id: string, data: any) =>
    apiCall(`/api/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteUser: (id: string) =>
    apiCall(`/api/users/${id}`, { method: 'DELETE' }),
  updateUserRole: (id: string, role: string) =>
    apiCall(`/api/users/${id}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    }),
  deactivateUser: (id: string) =>
    apiCall(`/api/users/${id}/deactivate`, { method: 'PUT' }),
  activateUser: (id: string) =>
    apiCall(`/api/users/${id}/activate`, { method: 'PUT' }),
};

// Products API calls
export const productsApi = {
  getProducts: (page = 1, limit = 12, category = '', search = '') =>
    apiCall(`/api/products?page=${page}&limit=${limit}&category=${category}&search=${search}`),
  getProduct: (id: string) => apiCall(`/api/products/${id}`),
  createProduct: (data: any) =>
    apiCall('/api/products', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateProduct: (id: string, data: any) =>
    apiCall(`/api/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteProduct: (id: string) =>
    apiCall(`/api/products/${id}`, { method: 'DELETE' }),
  getUserProducts: (userId: string) =>
    apiCall(`/api/products/user/${userId}`),
  searchProducts: (query: string, filters: any = {}) =>
    apiCall('/api/products/search', {
      method: 'POST',
      body: JSON.stringify({ query, filters }),
    }),
};

// Orders API calls
export const ordersApi = {
  getOrders: (page = 1, limit = 10) =>
    apiCall(`/api/orders?page=${page}&limit=${limit}`),
  getOrder: (id: string) => apiCall(`/api/orders/${id}`),
  createOrder: (data: any) =>
    apiCall('/api/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateOrder: (id: string, data: any) =>
    apiCall(`/api/orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  getUserOrders: (userId: string) =>
    apiCall(`/api/orders/user/${userId}`),
  getSellerOrders: (sellerId: string) =>
    apiCall(`/api/orders/seller/${sellerId}`),
};

// Payments API calls
export const paymentsApi = {
  createPaymentIntent: (amount: number, currency = 'usd') =>
    apiCall('/api/payments/create-intent', {
      method: 'POST',
      body: JSON.stringify({ amount, currency }),
    }),
  confirmPayment: (paymentIntentId: string) =>
    apiCall('/api/payments/confirm', {
      method: 'POST',
      body: JSON.stringify({ paymentIntentId }),
    }),
  getPaymentHistory: (page = 1, limit = 10) =>
    apiCall(`/api/payments/history?page=${page}&limit=${limit}`),
};

// Analytics API calls
export const analyticsApi = {
  getDashboardStats: () => apiCall('/api/analytics/dashboard'),
  getRevenueStats: (period = '30d') =>
    apiCall(`/api/analytics/revenue?period=${period}`),
  getUserStats: (period = '30d') =>
    apiCall(`/api/analytics/users?period=${period}`),
  getProductStats: (period = '30d') =>
    apiCall(`/api/analytics/products?period=${period}`),
  getSalesStats: (period = '30d') =>
    apiCall(`/api/analytics/sales?period=${period}`),
};

// Categories API calls
export const categoriesApi = {
  getCategories: () => apiCall('/api/categories'),
  getCategory: (id: string) => apiCall(`/api/categories/${id}`),
  createCategory: (data: any) =>
    apiCall('/api/categories', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateCategory: (id: string, data: any) =>
    apiCall(`/api/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteCategory: (id: string) =>
    apiCall(`/api/categories/${id}`, { method: 'DELETE' }),
};

// Messages API calls
export const messagesApi = {
  getConversations: () => apiCall('/api/messages/conversations'),
  getMessages: (conversationId: string) =>
    apiCall(`/api/messages/${conversationId}`),
  sendMessage: (data: any) =>
    apiCall('/api/messages', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  markAsRead: (conversationId: string) =>
    apiCall(`/api/messages/${conversationId}/read`, { method: 'PUT' }),
};

// File upload API calls
export const uploadApi = {
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    
    return fetch(`${API_BASE_URL}/api/upload/image`, {
      method: 'POST',
      body: formData,
    }).then(res => res.json());
  },
  uploadMultipleImages: (files: File[]) => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    
    return fetch(`${API_BASE_URL}/api/upload/images`, {
      method: 'POST',
      body: formData,
    }).then(res => res.json());
  },
};

// Error handling
export const handleApiError = (error: any): string => {
  if (typeof error === 'string') return error;
  if (error?.message) return error.message;
  if (error?.error) return error.error;
  return 'An unexpected error occurred';
};

// Request interceptor for adding auth token
export const setAuthToken = (token: string) => {
  // This would typically be handled by a global state management solution
  // For now, we'll store it in localStorage
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token);
  }
};

export const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
};

export const removeAuthToken = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
  }
};
