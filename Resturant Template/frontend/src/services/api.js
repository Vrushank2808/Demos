const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Generic fetch wrapper
const fetchAPI = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Add auth token if available
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Content API
export const contentAPI = {
  getHero: () => fetchAPI('/content/hero'),
  getFeatures: () => fetchAPI('/content/features'),
  getServices: () => fetchAPI('/content/services'),
  getOffers: () => fetchAPI('/content/offers'),
  getReviews: (featured = false) => fetchAPI(`/content/reviews${featured ? '?featured=true' : ''}`),
  getStats: (page) => fetchAPI(`/content/stats${page ? `?page=${page}` : ''}`),
  getTeam: () => fetchAPI('/content/team'),
  getGallery: (category) => fetchAPI(`/content/gallery${category ? `?category=${category}` : ''}`),
  getSettings: () => fetchAPI('/content/settings'),
  getSetting: (key) => fetchAPI(`/content/settings/${key}`),
};

// Menu API
export const menuAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchAPI(`/menu${query ? `?${query}` : ''}`);
  },
  getCategories: () => fetchAPI('/menu/categories'),
  getById: (id) => fetchAPI(`/menu/${id}`),
  create: (data) => fetchAPI('/menu', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => fetchAPI(`/menu/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => fetchAPI(`/menu/${id}`, { method: 'DELETE' }),
};

// Orders API
export const ordersAPI = {
  create: (data) => fetchAPI('/orders', { method: 'POST', body: JSON.stringify(data) }),
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchAPI(`/orders${query ? `?${query}` : ''}`);
  },
  getById: (id) => fetchAPI(`/orders/${id}`),
  updateStatus: (id, status) => fetchAPI(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),
  getMyOrders: () => fetchAPI('/orders/my/orders'),
};

// Reservations API
export const reservationsAPI = {
  create: (data) => fetchAPI('/reservations', { method: 'POST', body: JSON.stringify(data) }),
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchAPI(`/reservations${query ? `?${query}` : ''}`);
  },
  getToday: () => fetchAPI('/reservations/today'),
  getById: (id) => fetchAPI(`/reservations/${id}`),
  updateStatus: (id, data) => fetchAPI(`/reservations/${id}/status`, { method: 'PUT', body: JSON.stringify(data) }),
  cancel: (id) => fetchAPI(`/reservations/${id}/cancel`, { method: 'POST' }),
  getMyReservations: () => fetchAPI('/reservations/my/reservations'),
};

// Contact API
export const contactAPI = {
  submit: (data) => fetchAPI('/contact', { method: 'POST', body: JSON.stringify(data) }),
  getAll: (status) => fetchAPI(`/contact${status ? `?status=${status}` : ''}`),
  getById: (id) => fetchAPI(`/contact/${id}`),
  reply: (id, reply) => fetchAPI(`/contact/${id}/reply`, { method: 'POST', body: JSON.stringify({ reply }) }),
  delete: (id) => fetchAPI(`/contact/${id}`, { method: 'DELETE' }),
};

// Auth API
export const authAPI = {
  register: (data) => fetchAPI('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data) => fetchAPI('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  getMe: () => fetchAPI('/auth/me'),
  updateProfile: (data) => fetchAPI('/auth/profile', { method: 'PUT', body: JSON.stringify(data) }),
  changePassword: (data) => fetchAPI('/auth/change-password', { method: 'PUT', body: JSON.stringify(data) }),
};

// Analytics API
export const analyticsAPI = {
  getDashboard: () => fetchAPI('/analytics/dashboard'),
  getRevenue: (period) => fetchAPI(`/analytics/revenue${period ? `?period=${period}` : ''}`),
  getTopItems: (limit) => fetchAPI(`/analytics/top-items${limit ? `?limit=${limit}` : ''}`),
  getOrdersByStatus: () => fetchAPI('/analytics/orders-by-status'),
  getSalesByCategory: () => fetchAPI('/analytics/sales-by-category'),
  getRecentActivity: () => fetchAPI('/analytics/recent-activity'),
};

// Customers API (Admin)
export const customersAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchAPI(`/customers${query ? `?${query}` : ''}`);
  },
  getStats: () => fetchAPI('/customers/stats'),
  getById: (id) => fetchAPI(`/customers/${id}`),
  update: (id, data) => fetchAPI(`/customers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
};

export default {
  content: contentAPI,
  menu: menuAPI,
  orders: ordersAPI,
  reservations: reservationsAPI,
  contact: contactAPI,
  auth: authAPI,
  analytics: analyticsAPI,
  customers: customersAPI,
};
