/**
 * ZEVORA REST API Client
 * Enhanced with Secure Authentication & Session Management
 */
const API = {
  baseUrl: '/api',

  // Session Token Storage
  getToken() {
    return localStorage.getItem('zevora_token') || sessionStorage.getItem('zevora_token') || '';
  },

  setToken(token, remember = false) {
    if (remember) {
      localStorage.setItem('zevora_token', token);
      sessionStorage.removeItem('zevora_token');
    } else {
      sessionStorage.setItem('zevora_token', token);
      localStorage.removeItem('zevora_token');
    }
  },

  removeToken() {
    localStorage.removeItem('zevora_token');
    sessionStorage.removeItem('zevora_token');
  },

  getHeaders(customHeaders = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...customHeaders
    };
    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  },

  // --- AUTHENTICATION API ---
  async login(email, password, rememberMe = false) {
    const res = await fetch(`${this.baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, rememberMe })
    });
    const data = await res.json();
    if (data.success && data.token) {
      this.setToken(data.token, rememberMe);
    }
    return data;
  },

  async signup(userData) {
    const res = await fetch(`${this.baseUrl}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    const data = await res.json();
    if (data.success && data.token) {
      this.setToken(data.token, true);
    }
    return data;
  },

  async getMe() {
    const token = this.getToken();
    if (!token) return { success: false, authenticated: false };

    try {
      const res = await fetch(`${this.baseUrl}/auth/me`, {
        headers: this.getHeaders()
      });
      return await res.json();
    } catch (e) {
      return { success: false, authenticated: false };
    }
  },

  async logout() {
    try {
      await fetch(`${this.baseUrl}/auth/logout`, {
        method: 'POST',
        headers: this.getHeaders()
      });
    } catch (e) {}
    this.removeToken();
    return { success: true };
  },

  async forgotPassword(email) {
    const res = await fetch(`${this.baseUrl}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    return res.json();
  },

  // --- CATALOG & CART APIS ---
  async getCategories() {
    const res = await fetch(`${this.baseUrl}/categories`);
    return res.json();
  },

  async getProducts(params = {}) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${this.baseUrl}/products?${query}`);
    return res.json();
  },

  async getProduct(id) {
    const res = await fetch(`${this.baseUrl}/products/${id}`);
    return res.json();
  },

  async getCart() {
    const res = await fetch(`${this.baseUrl}/cart`, {
      headers: this.getHeaders()
    });
    return res.json();
  },

  async addToCart(productId, quantity = 1) {
    const res = await fetch(`${this.baseUrl}/cart`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ productId, quantity })
    });
    return res.json();
  },

  async updateCartItem(productId, quantity) {
    const res = await fetch(`${this.baseUrl}/cart/${productId}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify({ quantity })
    });
    return res.json();
  },

  async removeFromCart(productId) {
    const res = await fetch(`${this.baseUrl}/cart/${productId}`, {
      method: 'DELETE',
      headers: this.getHeaders()
    });
    return res.json();
  },

  async getWishlist() {
    const res = await fetch(`${this.baseUrl}/wishlist`, {
      headers: this.getHeaders()
    });
    return res.json();
  },

  async toggleWishlist(productId) {
    const res = await fetch(`${this.baseUrl}/wishlist/toggle`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ productId })
    });
    return res.json();
  },

  async getUser() {
    const res = await fetch(`${this.baseUrl}/user`, {
      headers: this.getHeaders()
    });
    return res.json();
  },

  async checkout(payload = {}) {
    const res = await fetch(`${this.baseUrl}/checkout`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload)
    });
    return res.json();
  },

  async getOrders() {
    const res = await fetch(`${this.baseUrl}/orders`, {
      headers: this.getHeaders()
    });
    return res.json();
  }
};

window.API = API;
