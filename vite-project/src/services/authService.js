const API_URL = 'http://localhost:4000/api/auth';

// Interceptor para agregar token a las requests
export const authFetch = async (url, options = {}) => {
  const token = localStorage.getItem('token');
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${url}`, config);
  return response;
};

export const authService = {
  login: async (credentials) => {
    const response = await authFetch('/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    return response.json();
  },

  register: async (userData) => {
    const response = await authFetch('/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    return response.json();
  },

  verifyToken: async () => {
    const response = await authFetch('/verify');
    return response.json();
  },
};