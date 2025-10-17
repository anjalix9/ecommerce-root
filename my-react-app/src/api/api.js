const API_BASE_URL = '/api';

// Helper function to get auth token
const getAuthToken = () => localStorage.getItem('token');

// Helper function for API requests
const apiRequest = async (url, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
};

// Products API
export const getProducts = () => apiRequest('/products');
export const getProductById = (id) => apiRequest(`/products/${id}`);

// Auth API
export const registerUser = (userData) => apiRequest('/users/register', {
  method: 'POST',
  body: JSON.stringify(userData),
});

export const loginUser = (userData) => apiRequest('/users/login', {
  method: 'POST',
  body: JSON.stringify(userData),
});

// Orders API
export const createOrder = (orderData) => apiRequest('/orders', {
  method: 'POST',
  body: JSON.stringify(orderData),
});

export const getUserOrders = () => apiRequest('/orders/myorders');
