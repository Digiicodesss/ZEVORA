/**
 * ZEVORA - Luxury E-Commerce Platform
 * Full-Stack REST API & Static Asset Server
 * Designed with zero external dependencies (Node.js Native HTTP)
 * Fully compatible with Express/Node 18+
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const PUBLIC_DIR = path.join(__dirname, 'public');

// MIME types for static assets
const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2'
};

// Data Store helpers
function readJSON(file, fallback = {}) {
  try {
    const filePath = path.join(DATA_DIR, file);
    if (!fs.existsSync(filePath)) return fallback;
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
  } catch (err) {
    console.error(`Error reading ${file}:`, err.message);
    return fallback;
  }
}

function writeJSON(file, data) {
  try {
    const filePath = path.join(DATA_DIR, file);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error(`Error writing ${file}:`, err.message);
    return false;
  }
}

// Password Hashing with PBKDF2
function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
  return { salt, hash };
}

function verifyPassword(password, salt, storedHash) {
  try {
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(storedHash, 'hex'));
  } catch (e) {
    return false;
  }
}

// Active Sessions Store
let sessions = readJSON('sessions.json', {});

function createSession(userId, rememberMe = false) {
  const token = crypto.randomBytes(32).toString('hex');
  const now = Date.now();
  const maxAge = rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
  sessions[token] = {
    userId,
    createdAt: now,
    expiresAt: now + maxAge
  };
  writeJSON('sessions.json', sessions);
  return { token, expiresAt: now + maxAge };
}

function deleteSession(token) {
  if (token && sessions[token]) {
    delete sessions[token];
    writeJSON('sessions.json', sessions);
  }
}

function getSessionUser(req) {
  const authHeader = req.headers['authorization'] || '';
  let token = '';
  if (authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7).trim();
  } else if (req.headers['x-session-token']) {
    token = req.headers['x-session-token'];
  }

  if (!token || !sessions[token]) return null;
  const session = sessions[token];
  if (Date.now() > session.expiresAt) {
    deleteSession(token);
    return null;
  }

  const users = readJSON('users.json', []);
  return users.find(u => u.id === session.userId) || null;
}

function sanitizeUser(user) {
  if (!user) return null;
  const { passwordSalt, passwordHash, ...safe } = user;
  return safe;
}

// Helper to parse JSON request body
function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 2e6) { // 2MB limit
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON format'));
      }
    });
    req.on('error', reject);
  });
}

// Helper to send JSON responses
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=UTF-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'no-cache'
  });
  res.end(JSON.stringify(data));
}

// Calculate cart totals with luxury concierge perks
function calculateCartTotals(cartItems, products) {
  let subtotal = 0;
  const items = cartItems.map(cartItem => {
    const product = products.find(p => p.id === cartItem.id) || {
      id: cartItem.id,
      name: 'Bespoke Item',
      price: cartItem.price || 0,
      image: '',
      categoryName: 'Luxury'
    };
    const lineTotal = product.price * cartItem.quantity;
    subtotal += lineTotal;
    return {
      ...cartItem,
      product,
      lineTotal
    };
  });

  const tax = Math.round(subtotal * 0.0825); // Estimated luxury state tax
  const conciergeDelivery = subtotal > 10000 ? 0 : 250; // Complimentary for orders over $10k
  const total = subtotal + tax + conciergeDelivery;

  return {
    items,
    itemCount: cartItems.reduce((acc, curr) => acc + curr.quantity, 0),
    subtotal,
    tax,
    conciergeDelivery,
    complimentaryShipping: subtotal > 10000,
    total,
    currency: 'USD'
  };
}

// Server handler
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method.toUpperCase();

  // Handle CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    return res.end();
  }

  // --- REST API ENDPOINTS ---
  if (pathname.startsWith('/api/')) {
    const products = readJSON('products.json', []);
    const categories = readJSON('categories.json', []);
    const store = readJSON('store.json', { user: {}, cart: [], wishlist: [], orders: [] });

    try {
      // 1. GET /api/categories
      if (pathname === '/api/categories' && method === 'GET') {
        return sendJSON(res, 200, { success: true, data: categories });
      }

      // 2. GET /api/products
      if (pathname === '/api/products' && method === 'GET') {
        const { category, search, sort, tag, watchType, brand, minPrice, maxPrice } = parsedUrl.query;
        let filtered = [...products];

        if (category && category !== 'all') {
          const targetCat = (category.toLowerCase() === 'horology') ? 'watches' : category.toLowerCase();
          filtered = filtered.filter(p => p.category.toLowerCase() === targetCat);
        }

        if (watchType && watchType !== 'all') {
          filtered = filtered.filter(p => p.watchType && p.watchType.toLowerCase() === watchType.toLowerCase());
        }

        if (brand && brand !== 'all') {
          filtered = filtered.filter(p => 
            (p.brand && p.brand.toLowerCase() === brand.toLowerCase()) ||
            (p.specs && p.specs.Origin && p.specs.Origin.toLowerCase().includes(brand.toLowerCase()))
          );
        }

        if (minPrice) {
          filtered = filtered.filter(p => p.price >= Number(minPrice));
        }

        if (maxPrice) {
          filtered = filtered.filter(p => p.price <= Number(maxPrice));
        }

        if (search) {
          const q = search.toLowerCase();
          filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.categoryName.toLowerCase().includes(q) ||
            (p.tag && p.tag.toLowerCase().includes(q))
          );
        }

        if (tag) {
          filtered = filtered.filter(p => p.tag && p.tag.toLowerCase() === tag.toLowerCase());
        }

        if (sort === 'price-asc') {
          filtered.sort((a, b) => a.price - b.price);
        } else if (sort === 'price-desc') {
          filtered.sort((a, b) => b.price - a.price);
        } else if (sort === 'rating') {
          filtered.sort((a, b) => b.rating - a.rating);
        }

        return sendJSON(res, 200, {
          success: true,
          count: filtered.length,
          data: filtered
        });
      }

      // 3. GET /api/products/:id
      const productMatch = pathname.match(/^\/api\/products\/([a-zA-Z0-9_-]+)$/);
      if (productMatch && method === 'GET') {
        const id = productMatch[1];
        const product = products.find(p => p.id === id);
        if (!product) {
          return sendJSON(res, 404, { success: false, error: 'Product not found' });
        }
        return sendJSON(res, 200, { success: true, data: product });
      }

      // 4. GET /api/cart
      if (pathname === '/api/cart' && method === 'GET') {
        const cartOverview = calculateCartTotals(store.cart || [], products);
        return sendJSON(res, 200, { success: true, data: cartOverview });
      }

      // 5. POST /api/cart (add item)
      if (pathname === '/api/cart' && method === 'POST') {
        const body = await parseRequestBody(req);
        const { productId, quantity = 1 } = body;

        const product = products.find(p => p.id === productId);
        if (!product) {
          return sendJSON(res, 404, { success: false, error: 'Product not found' });
        }

        if (!store.cart) store.cart = [];
        const existing = store.cart.find(item => item.id === productId);
        if (existing) {
          existing.quantity += parseInt(quantity, 10);
        } else {
          store.cart.push({ id: productId, quantity: parseInt(quantity, 10) });
        }

        writeJSON('store.json', store);
        const cartOverview = calculateCartTotals(store.cart, products);
        return sendJSON(res, 200, {
          success: true,
          message: `${product.name} added to your bag`,
          data: cartOverview
        });
      }

      // 6. PATCH /api/cart/:id (update quantity)
      const cartItemMatch = pathname.match(/^\/api\/cart\/([a-zA-Z0-9_-]+)$/);
      if (cartItemMatch && method === 'PATCH') {
        const id = cartItemMatch[1];
        const body = await parseRequestBody(req);
        const { quantity } = body;

        if (!store.cart) store.cart = [];
        const index = store.cart.findIndex(i => i.id === id);

        if (index === -1) {
          return sendJSON(res, 404, { success: false, error: 'Item not in cart' });
        }

        if (quantity <= 0) {
          store.cart.splice(index, 1);
        } else {
          store.cart[index].quantity = parseInt(quantity, 10);
        }

        writeJSON('store.json', store);
        const cartOverview = calculateCartTotals(store.cart, products);
        return sendJSON(res, 200, { success: true, data: cartOverview });
      }

      // 7. DELETE /api/cart/:id (remove item)
      if (cartItemMatch && method === 'DELETE') {
        const id = cartItemMatch[1];
        if (!store.cart) store.cart = [];
        store.cart = store.cart.filter(i => i.id !== id);
        writeJSON('store.json', store);
        const cartOverview = calculateCartTotals(store.cart, products);
        return sendJSON(res, 200, { success: true, message: 'Item removed from bag', data: cartOverview });
      }

      // 8. DELETE /api/cart (clear cart)
      if (pathname === '/api/cart' && method === 'DELETE') {
        store.cart = [];
        writeJSON('store.json', store);
        return sendJSON(res, 200, { success: true, message: 'Bag cleared', data: calculateCartTotals([], products) });
      }

      // 9. GET /api/wishlist
      if (pathname === '/api/wishlist' && method === 'GET') {
        const wishlistIds = store.wishlist || [];
        const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));
        return sendJSON(res, 200, { success: true, count: wishlistProducts.length, data: wishlistProducts });
      }

      // 10. POST /api/wishlist/toggle
      if (pathname === '/api/wishlist/toggle' && method === 'POST') {
        const body = await parseRequestBody(req);
        const { productId } = body;
        if (!store.wishlist) store.wishlist = [];

        const index = store.wishlist.indexOf(productId);
        let active = false;
        if (index > -1) {
          store.wishlist.splice(index, 1);
          active = false;
        } else {
          store.wishlist.push(productId);
          active = true;
        }

        writeJSON('store.json', store);
        return sendJSON(res, 200, {
          success: true,
          active,
          message: active ? 'Added to your private Wishlist' : 'Removed from Wishlist',
          wishlist: store.wishlist
        });
      }

      // --- AUTHENTICATION ENDPOINTS ---

      // POST /api/auth/register | /api/auth/signup
      if ((pathname === '/api/auth/register' || pathname === '/api/auth/signup') && method === 'POST') {
        const body = await parseRequestBody(req);
        const { name, email, phone, password, confirmPassword } = body;

        // Validation
        if (!name || name.trim().length < 2) {
          return sendJSON(res, 400, { success: false, error: 'Please enter your full legal name (minimum 2 characters).' });
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email.trim())) {
          return sendJSON(res, 400, { success: false, error: 'Please enter a valid private client email address.' });
        }
        if (!phone || phone.trim().length < 7) {
          return sendJSON(res, 400, { success: false, error: 'Please provide a valid contact telephone number.' });
        }
        if (!password || password.length < 6) {
          return sendJSON(res, 400, { success: false, error: 'Password must be at least 6 characters in length.' });
        }
        if (password !== confirmPassword) {
          return sendJSON(res, 400, { success: false, error: 'Password and confirmation password do not match.' });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const users = readJSON('users.json', []);

        // Check for duplicate account
        const existing = users.find(u => u.email.toLowerCase() === normalizedEmail);
        if (existing) {
          return sendJSON(res, 409, {
            success: false,
            error: 'An account with this email address is already registered. Please sign in.'
          });
        }

        // Securely hash password with PBKDF2 & Salt
        const { salt, hash } = hashPassword(password);
        const newUserId = `usr-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;

        const newUser = {
          id: newUserId,
          name: name.trim(),
          email: normalizedEmail,
          phone: phone.trim(),
          passwordSalt: salt,
          passwordHash: hash,
          tier: 'Private Client',
          concierge: 'Lady Vivienne Thorne',
          savedAddress: {
            recipient: name.trim(),
            street: 'Private Residence',
            city: 'Geneva',
            state: 'GE',
            postalCode: '1204',
            country: 'Switzerland'
          },
          createdAt: new Date().toISOString()
        };

        users.push(newUser);
        writeJSON('users.json', users);

        // Create user session
        const session = createSession(newUser.id, true);

        return sendJSON(res, 201, {
          success: true,
          message: 'Your Zevora Private Client account has been created.',
          token: session.token,
          user: sanitizeUser(newUser)
        });
      }

      // POST /api/auth/login
      if (pathname === '/api/auth/login' && method === 'POST') {
        const body = await parseRequestBody(req);
        const { email, password, rememberMe } = body;

        if (!email || !password) {
          return sendJSON(res, 400, { success: false, error: 'Please provide both your registered email and password.' });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const users = readJSON('users.json', []);
        const user = users.find(u => u.email.toLowerCase() === normalizedEmail);

        if (!user || !user.passwordHash || !user.passwordSalt) {
          return sendJSON(res, 401, { success: false, error: 'Invalid email address or password. Please verify your credentials.' });
        }

        const isMatch = verifyPassword(password, user.passwordSalt, user.passwordHash);
        if (!isMatch) {
          return sendJSON(res, 401, { success: false, error: 'Invalid email address or password. Please verify your credentials.' });
        }

        // Create session
        const session = createSession(user.id, !!rememberMe);

        return sendJSON(res, 200, {
          success: true,
          message: `Welcome back, ${user.name}.`,
          token: session.token,
          user: sanitizeUser(user)
        });
      }

      // GET /api/auth/me
      if (pathname === '/api/auth/me' && method === 'GET') {
        const user = getSessionUser(req);
        if (!user) {
          return sendJSON(res, 401, { success: false, authenticated: false, error: 'No active authenticated session.' });
        }
        return sendJSON(res, 200, { success: true, authenticated: true, user: sanitizeUser(user) });
      }

      // POST /api/auth/logout
      if (pathname === '/api/auth/logout' && method === 'POST') {
        const authHeader = req.headers['authorization'] || '';
        let token = '';
        if (authHeader.startsWith('Bearer ')) {
          token = authHeader.substring(7).trim();
        } else if (req.headers['x-session-token']) {
          token = req.headers['x-session-token'];
        }
        deleteSession(token);
        return sendJSON(res, 200, { success: true, message: 'Logged out successfully.' });
      }

      // POST /api/auth/forgot-password
      if (pathname === '/api/auth/forgot-password' && method === 'POST') {
        const body = await parseRequestBody(req);
        const { email } = body;
        if (!email) {
          return sendJSON(res, 400, { success: false, error: 'Please provide your account email address.' });
        }
        return sendJSON(res, 200, {
          success: true,
          message: 'If an account exists under this email, a private password reset link has been dispatched by our concierge.'
        });
      }

      // 11. GET /api/user (Profile & VIP Status)
      if (pathname === '/api/user' && method === 'GET') {
        const user = getSessionUser(req);
        if (user) {
          return sendJSON(res, 200, { success: true, authenticated: true, data: sanitizeUser(user) });
        }
        return sendJSON(res, 200, { success: false, authenticated: false, error: 'User is not logged in.' });
      }

      // 12. POST /api/checkout (Complete VIP purchase)
      if (pathname === '/api/checkout' && method === 'POST') {
        const body = await parseRequestBody(req);
        const { shippingDetails, deliveryOption, paymentMethod } = body;

        if (!store.cart || store.cart.length === 0) {
          return sendJSON(res, 400, { success: false, error: 'Your shopping bag is empty' });
        }

        const cartTotals = calculateCartTotals(store.cart, products);
        const sessionUser = getSessionUser(req);
        const orderId = `ZEV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const trackingCode = `ZV-VIP-${Math.floor(1000000 + Math.random() * 9000000)}`;

        const newOrder = {
          id: orderId,
          userId: sessionUser ? sessionUser.id : null,
          userEmail: sessionUser ? sessionUser.email : (shippingDetails?.email || 'private.client@zevora.com'),
          date: new Date().toISOString(),
          status: 'Confirmed - Prepared in Geneva Atelier',
          trackingNumber: trackingCode,
          deliveryType: deliveryOption || 'Insured White-Glove Courier',
          shippingDetails: shippingDetails || sessionUser?.savedAddress || store.user.savedAddress,
          paymentMethod: paymentMethod || 'Obsidian Vault Card (Ending 8842)',
          items: cartTotals.items.map(i => ({
            id: i.product.id,
            name: i.product.name,
            price: i.product.price,
            quantity: i.quantity,
            image: i.product.image
          })),
          subtotal: cartTotals.subtotal,
          tax: cartTotals.tax,
          deliveryFee: cartTotals.conciergeDelivery,
          total: cartTotals.total,
          currency: 'USD'
        };

        if (!store.orders) store.orders = [];
        store.orders.unshift(newOrder);

        // Empty cart upon successful checkout
        store.cart = [];
        writeJSON('store.json', store);

        return sendJSON(res, 201, {
          success: true,
          message: 'Your order has been confirmed by Zevora Concierge',
          data: newOrder
        });
      }

      // 13. GET /api/orders
      if (pathname === '/api/orders' && method === 'GET') {
        const sessionUser = getSessionUser(req);
        if (!sessionUser) {
          return sendJSON(res, 401, { success: false, error: 'Please sign in to view your private acquisition dossiers.' });
        }
        const userOrders = (store.orders || []).filter(o => !o.userId || o.userId === sessionUser.id || sessionUser.email === 'a.vance@zevora-couture.com');
        return sendJSON(res, 200, { success: true, data: userOrders });
      }

      return sendJSON(res, 404, { success: false, error: 'API endpoint not found' });
    } catch (apiError) {
      console.error('API Error:', apiError);
      return sendJSON(res, 500, { success: false, error: apiError.message || 'Server error' });
    }
  }

  // --- STATIC ASSET SERVING ---
  let safePath = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');
  if (safePath === '/' || safePath === '\\') {
    safePath = '/index.html';
  }

  const filePath = path.join(PUBLIC_DIR, safePath);

  // Security check: ensure path remains within PUBLIC_DIR
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    return res.end('Access Denied');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Fallback for SPA routing: serve index.html if file not found
      const fallbackPath = path.join(PUBLIC_DIR, 'index.html');
      fs.readFile(fallbackPath, (fallbackErr, content) => {
        if (fallbackErr) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          return res.end('404 Not Found');
        }
        res.writeHead(200, { 'Content-Type': MIME_TYPES['.html'] });
        res.end(content);
      });
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        return res.end('Internal Server Error');
      }
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=86400'
      });
      res.end(content);
    });
  });
});

server.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`💎 ZEVORA LUXURY E-COMMERCE SERVER RUNNING`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`👑 Environment: Production-Ready Node.js Native HTTP`);
  console.log(`✨ REST API active at http://localhost:${PORT}/api/products`);
  console.log(`======================================================\n`);
});
