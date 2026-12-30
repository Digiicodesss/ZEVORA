/**
 * ZEVORA Luxury E-Commerce - Main Application Logic
 * Professional Client Authentication, Dedicated Watches Atelier & Luxury Architecture
 */

document.addEventListener('DOMContentLoaded', async () => {
  // Global Application State
  const state = {
    categories: [],
    products: [],
    activeCategory: 'all',
    currentView: 'home', // 'home' | 'watches'
    watchFilters: {
      type: 'all',
      brand: 'all',
      priceRange: 'all',
      sort: 'featured'
    },
    searchQuery: '',
    cart: { items: [], subtotal: 0, total: 0, itemCount: 0 },
    wishlist: [],
    user: null,
    selectedProduct: null
  };

  // Luxury dark obsidian & gold SVG watch fallback
  const WATCH_SVG_FALLBACK = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600' width='600' height='600'%3E%3Cdefs%3E%3CradialGradient id='obsidian' cx='50%25' cy='50%25' r='50%25'%3E%3Cstop offset='0%25' stop-color='%231a1b22'/%3E%3Cstop offset='70%25' stop-color='%230b0c0f'/%3E%3Cstop offset='100%25' stop-color='%23050507'/%3E%3C/radialGradient%3E%3ClinearGradient id='gold' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23f5e298'/%3E%3Cstop offset='50%25' stop-color='%23d4af37'/%3E%3Cstop offset='100%25' stop-color='%23aa7c11'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='600' height='600' fill='%2308080a'/%3E%3Ccircle cx='300' cy='300' r='230' fill='url(%23obsidian)' stroke='url(%23gold)' stroke-width='6'/%3E%3Ccircle cx='300' cy='300' r='210' fill='none' stroke='rgba(212,175,55,0.25)' stroke-width='1.5' stroke-dasharray='4 8'/%3E%3Ccircle cx='300' cy='300' r='180' fill='%230d0e13' stroke='rgba(212,175,55,0.4)' stroke-width='2'/%3E%3Ccircle cx='300' cy='390' r='48' fill='none' stroke='url(%23gold)' stroke-width='3'/%3E%3Ccircle cx='300' cy='390' r='38' fill='none' stroke='rgba(212,175,55,0.3)' stroke-dasharray='2 4'/%3E%3Cpath d='M300 375 L300 405 M285 390 L315 390' stroke='url(%23gold)' stroke-width='2'/%3E%3Cline x1='300' y1='105' x2='300' y2='125' stroke='url(%23gold)' stroke-width='4'/%3E%3Cline x1='300' y1='475' x2='300' y2='495' stroke='url(%23gold)' stroke-width='4'/%3E%3Cline x1='105' y1='300' x2='125' y2='300' stroke='url(%23gold)' stroke-width='4'/%3E%3Cline x1='475' y1='300' x2='495' y2='300' stroke='url(%23gold)' stroke-width='4'/%3E%3Cpath d='M300 300 L240 230' stroke='url(%23gold)' stroke-width='6' stroke-linecap='round'/%3E%3Cpath d='M300 300 L380 180' stroke='url(%23gold)' stroke-width='4' stroke-linecap='round'/%3E%3Ccircle cx='300' cy='300' r='10' fill='url(%23gold)'/%3E%3Ctext x='300' y='210' font-family='serif' font-size='18' fill='%23d4af37' text-anchor='middle' letter-spacing='5'%3EZEVORA%3C/text%3E%3Ctext x='300' y='230' font-family='sans-serif' font-size='9' fill='%238e909a' text-anchor='middle' letter-spacing='3'%3EGENÈVE%3C/text%3E%3C/svg%3E";

  // DOM Elements
  const el = {
    // Views
    homeView: document.getElementById('homeView'),
    watchesPageView: document.getElementById('watchesPageView'),

    // Branding & Header
    brandLogo: document.getElementById('brandLogo'),
    bagCount: document.getElementById('bagCount'),
    searchToggle: document.getElementById('searchToggle'),
    searchContainer: document.getElementById('searchContainer'),
    searchInput: document.getElementById('searchInput'),
    bagBtn: document.getElementById('bagBtn'),
    accountBtn: document.getElementById('accountBtn'),
    viewToggleBtn: document.getElementById('viewToggleBtn'),
    vipStatusText: document.getElementById('vipStatusText'),

    // Home Page Elements
    categoryList: document.getElementById('categoryList'),
    productGrid: document.getElementById('productGrid'),
    gridCounter: document.getElementById('gridCounter'),
    sectionTitle: document.getElementById('sectionTitle'),
    heroExploreBtn: document.getElementById('heroExploreBtn'),
    heroWatchesBtn: document.getElementById('heroWatchesBtn'),

    // Dedicated Watches Page Elements
    watchesBackHomeBtn: document.getElementById('watchesBackHomeBtn'),
    watchesBottomBackBtn: document.getElementById('watchesBottomBackBtn'),
    watchesProductGrid: document.getElementById('watchesProductGrid'),
    watchesGridCounter: document.getElementById('watchesGridCounter'),
    filterCountBadge: document.getElementById('filterCountBadge'),
    statWatchCount: document.getElementById('statWatchCount'),
    watchTypeFilter: document.getElementById('watchTypeFilter'),
    watchBrandFilter: document.getElementById('watchBrandFilter'),
    watchPriceFilter: document.getElementById('watchPriceFilter'),
    watchSortFilter: document.getElementById('watchSortFilter'),
    resetWatchFiltersBtn: document.getElementById('resetWatchFiltersBtn'),
    quickPills: document.querySelectorAll('.quick-pill'),

    // Bottom Tabs (Home, Categories, Wishlist, Account)
    tabHome: document.getElementById('tabHome'),
    tabCategories: document.getElementById('tabCategories'),
    tabWishlist: document.getElementById('tabWishlist'),
    tabAccount: document.getElementById('tabAccount'),

    // Modals
    modalBackdrop: document.getElementById('modalBackdrop'),
    modalSheet: document.getElementById('modalSheet'),
    modalContent: document.getElementById('modalContent'),
    toastContainer: document.getElementById('toastContainer')
  };

  // Format currency helper
  const formatMoney = (val, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0
    }).format(val);
  };

  // Toast notification helper
  const showToast = (message, icon = 'sparkles') => {
    const toast = document.createElement('div');
    toast.className = 'luxury-toast';
    toast.innerHTML = `
      <span style="color: var(--gold-light); display: flex;">${window.ICONS[icon] || window.ICONS.sparkles}</span>
      <span>${message}</span>
    `;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  };

  // ==========================================
  // INITIALIZATION & DATA FETCHING
  // ==========================================
  async function init() {
    try {
      // Setup UI static icons
      document.getElementById('headerSearchIcon').innerHTML = window.ICONS.search;
      document.getElementById('headerAccountIcon').innerHTML = window.ICONS.account;
      document.getElementById('headerBagIcon').innerHTML = window.ICONS.bag;
      
      document.getElementById('tabHomeIcon').innerHTML = window.ICONS.home;
      document.getElementById('tabCategoriesIcon').innerHTML = window.ICONS.grid;
      document.getElementById('tabWishlistIcon').innerHTML = window.ICONS.heart;
      document.getElementById('tabAccountIcon').innerHTML = window.ICONS.account;

      if (document.getElementById('backHomeIcon')) {
        document.getElementById('backHomeIcon').innerHTML = window.ICONS.arrowLeft;
      }
      if (document.getElementById('watchesAtelierIcon')) {
        document.getElementById('watchesAtelierIcon').innerHTML = window.ICONS.watch;
      }

      // Check user session
      const meRes = await window.API.getMe();
      if (meRes.success && meRes.user) {
        state.user = meRes.user;
        if (el.vipStatusText) {
          el.vipStatusText.textContent = `${meRes.user.name} (${meRes.user.tier || 'Private Client'})`;
        }
      }

      // Fetch initial data in parallel
      const [catRes, prodRes, cartRes, wishRes] = await Promise.all([
        window.API.getCategories(),
        window.API.getProducts(),
        window.API.getCart(),
        window.API.getWishlist()
      ]);

      if (catRes.success) state.categories = catRes.data;
      if (prodRes.success) state.products = prodRes.data;
      if (cartRes.success) state.cart = cartRes.data;
      if (wishRes.success) state.wishlist = wishRes.data.map(p => p.id);

      updateBagBadge();
      renderCategories();
      renderProducts();
      setupEventListeners();

      // Check URL hash for direct deep linking
      if (window.location.hash === '#watches') {
        showWatchesPage();
      } else if (window.location.hash === '#account') {
        openAccountModal();
      }
    } catch (err) {
      console.error('Initialization error:', err);
      showToast('Welcome to Zevora Private Client', 'sparkles');
    }
  }

  // Update shopping bag count badge
  function updateBagBadge() {
    const count = state.cart.itemCount || 0;
    el.bagCount.textContent = count;
    el.bagCount.style.display = count > 0 ? 'flex' : 'none';
  }

  // ==========================================
  // NAVIGATION & VIEW SWITCHER
  // ==========================================
  function showWatchesPage() {
    state.currentView = 'watches';

    // Toggle views
    el.homeView.style.display = 'none';
    el.watchesPageView.style.display = 'block';

    // Update bottom nav
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

    // Update hash
    if (window.location.hash !== '#watches') {
      history.pushState(null, '', '#watches');
    }

    // Scroll smoothly to top of watches collection
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Render watches collection with active filters
    renderWatchesCollection();
  }

  function showHomePage(targetCategory = 'all') {
    state.currentView = 'home';

    // Toggle views
    el.watchesPageView.style.display = 'none';
    el.homeView.style.display = 'block';

    // Update bottom nav
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    el.tabHome.classList.add('active');

    // Update hash
    if (window.location.hash) {
      history.pushState(null, '', window.location.pathname);
    }

    // Select category and scroll to top
    selectCategory(targetCategory);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Category filter on Home View
  function selectCategory(catId) {
    state.activeCategory = catId;

    // Update Category Carousel Items
    document.querySelectorAll('.category-item').forEach(item => {
      item.classList.toggle('active', item.dataset.id === catId);
    });

    const catObj = state.categories.find(c => c.id === catId);
    el.sectionTitle.textContent = catId === 'all' ? 'Exclusive Works' : `${(catObj?.name || catId).toUpperCase()} COLLECTION`;

    fetchAndRenderFilteredProducts();
  }

  // ==========================================
  // HOME PAGE PRODUCTS RENDERING
  // ==========================================
  function renderCategories() {
    if (!el.categoryList) return;
    el.categoryList.innerHTML = state.categories.map(cat => {
      const iconSvg = window.ICONS[cat.icon] || window.ICONS.sparkles;
      const isActive = state.activeCategory === cat.id ? 'active' : '';
      return `
        <li class="category-item ${isActive}" data-id="${cat.id}">
          <div class="cat-icon-frame">
            ${iconSvg}
          </div>
          <span class="category-name">${cat.name}</span>
        </li>
      `;
    }).join('');

    // Attach click handlers
    el.categoryList.querySelectorAll('.category-item').forEach(item => {
      item.addEventListener('click', () => {
        const catId = item.dataset.id;
        if (catId === 'watches') {
          showWatchesPage();
        } else {
          selectCategory(catId);
        }
      });
    });
  }

  async function fetchAndRenderFilteredProducts() {
    const params = {};
    if (state.activeCategory !== 'all') params.category = state.activeCategory;
    if (state.searchQuery) params.search = state.searchQuery;

    const res = await window.API.getProducts(params);
    if (res.success) {
      state.products = res.data;
      renderProducts();
    }
  }

  function renderProducts() {
    el.gridCounter.textContent = `${state.products.length} CREATIONS`;

    if (state.products.length === 0) {
      el.productGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; color: var(--text-muted);">
          <div style="width: 48px; height: 48px; margin: 0 auto 12px; color: var(--gold-border);">${window.ICONS.sparkles}</div>
          <h3 style="font-family: 'Cinzel', serif; color: var(--gold-light); margin-bottom: 6px;">No Creations Found</h3>
          <p style="font-size: 12px;">Refine your search or explore our complete collections.</p>
        </div>
      `;
      return;
    }

    el.productGrid.innerHTML = state.products.map(product => {
      const isWishlisted = state.wishlist.includes(product.id);
      const isWatch = product.category === 'watches';

      return `
        <div class="product-card" data-id="${product.id}">
          <div class="product-thumb-wrap">
            <img src="${product.image}" 
                 alt="${product.name}" 
                 class="product-image" 
                 loading="lazy" 
                 onerror="this.onerror=null; this.src='${WATCH_SVG_FALLBACK}';">
            <span class="product-badge">${product.tag || product.badge}</span>
            ${isWatch && product.watchTypeLabel ? `<span class="watch-card-type-badge">${product.watchTypeLabel}</span>` : ''}
            <button class="wishlist-toggle-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" title="Add to Wishlist">
              ${window.ICONS.heart}
            </button>
          </div>
          <div class="product-info">
            <span class="product-category-name">${product.categoryName}</span>
            <h3 class="product-name">${product.name}</h3>
            ${isWatch && product.specs?.Origin ? `<div class="watch-specs-preview">⚙ ${product.specs.Origin}</div>` : ''}
            <div class="product-meta">
              <span class="product-price">${formatMoney(product.price, product.currency)}</span>
              <button class="btn-add-bag" data-id="${product.id}" title="Add to Bag">
                <span>+</span> Add
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach card event listeners
    el.productGrid.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.wishlist-toggle-btn') || e.target.closest('.btn-add-bag')) return;
        const productId = card.dataset.id;
        openProductModal(productId);
      });
    });

    // Wishlist buttons
    el.productGrid.querySelectorAll('.wishlist-toggle-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        const res = await window.API.toggleWishlist(id);
        if (res.success) {
          state.wishlist = res.wishlist;
          btn.classList.toggle('active', res.active);
          showToast(res.message, res.active ? 'heart' : 'sparkles');
        }
      });
    });

    // Quick Add to Bag buttons
    el.productGrid.querySelectorAll('.btn-add-bag').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        const res = await window.API.addToCart(id, 1);
        if (res.success) {
          state.cart = res.data;
          updateBagBadge();
          showToast(res.message, 'bag');
        }
      });
    });
  }

  // ==========================================
  // DEDICATED WATCHES ATELIER COLLECTION RENDERING
  // ==========================================
  function renderWatchesCollection() {
    // Filter all watch products from catalog
    let watches = state.products.filter(p => p.category === 'watches');

    if (el.statWatchCount) {
      el.statWatchCount.textContent = watches.length || 10;
    }

    // 1. Filter by Watch Type
    if (state.watchFilters.type && state.watchFilters.type !== 'all') {
      watches = watches.filter(w => w.watchType && w.watchType.toLowerCase() === state.watchFilters.type.toLowerCase());
    }

    // 2. Filter by Brand / Atelier Origin
    if (state.watchFilters.brand && state.watchFilters.brand !== 'all') {
      const b = state.watchFilters.brand.toLowerCase();
      watches = watches.filter(w => 
        (w.brand && w.brand.toLowerCase() === b) ||
        (w.specs?.Origin && w.specs.Origin.toLowerCase().includes(b))
      );
    }

    // 3. Filter by Price Range
    if (state.watchFilters.priceRange && state.watchFilters.priceRange !== 'all') {
      if (state.watchFilters.priceRange === 'under25k') {
        watches = watches.filter(w => w.price < 25000);
      } else if (state.watchFilters.priceRange === '25k-50k') {
        watches = watches.filter(w => w.price >= 25000 && w.price <= 50000);
      } else if (state.watchFilters.priceRange === 'over50k') {
        watches = watches.filter(w => w.price > 50000);
      }
    }

    // 4. Search Query if active
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      watches = watches.filter(w => 
        w.name.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q) ||
        (w.brand && w.brand.toLowerCase().includes(q)) ||
        (w.specs?.Movement && w.specs.Movement.toLowerCase().includes(q))
      );
    }

    // 5. Sort Order
    if (state.watchFilters.sort === 'price-asc') {
      watches.sort((a, b) => a.price - b.price);
    } else if (state.watchFilters.sort === 'price-desc') {
      watches.sort((a, b) => b.price - a.price);
    } else if (state.watchFilters.sort === 'rating') {
      watches.sort((a, b) => b.rating - a.rating);
    }

    // Update Counters
    el.watchesGridCounter.textContent = `${watches.length} TIMEPIECES`;
    el.filterCountBadge.textContent = `${watches.length} Available`;

    // Render Grid
    if (watches.length === 0) {
      el.watchesProductGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; color: var(--text-muted); background: rgba(18,19,26,0.6); border-radius: 14px; border: 1px solid var(--border-subtle);">
          <div style="width: 52px; height: 52px; margin: 0 auto 12px; color: var(--gold-primary);">${window.ICONS.watch}</div>
          <h3 style="font-family: 'Cinzel', serif; color: var(--gold-light); font-size: 18px; margin-bottom: 6px;">No Timepieces Match Your Filter Criteria</h3>
          <p style="font-size: 12px; max-width: 380px; margin: 0 auto 18px; line-height: 1.5;">Adjust your brand, price range, or complication filter to explore other grand complications in our vault.</p>
          <button class="btn-luxury-outline" id="emptyResetBtn">Reset All Filters</button>
        </div>
      `;
      document.getElementById('emptyResetBtn')?.addEventListener('click', resetAllWatchFilters);
      return;
    }

    el.watchesProductGrid.innerHTML = watches.map(watch => {
      const isWishlisted = state.wishlist.includes(watch.id);
      const movementInfo = watch.specs?.Movement?.split('(')[0] || 'In-House Haute Calibre';

      return `
        <div class="product-card watch-card" data-id="${watch.id}">
          <div class="product-thumb-wrap">
            <img src="${watch.image}" 
                 alt="${watch.name}" 
                 class="product-image" 
                 loading="lazy" 
                 onerror="this.onerror=null; this.src='${WATCH_SVG_FALLBACK}';">
            <span class="product-badge">${watch.badge || watch.tag || 'Haute Horlogerie'}</span>
            ${watch.watchTypeLabel ? `<span class="watch-card-type-badge">${watch.watchTypeLabel}</span>` : ''}
            <button class="wishlist-toggle-btn ${isWishlisted ? 'active' : ''}" data-id="${watch.id}" title="Add to Private Wishlist">
              ${window.ICONS.heart}
            </button>
          </div>
          <div class="product-info">
            <div class="watch-brand-tag">
              <span>👑</span>
              <span>${watch.brand || 'Zevora Horlogerie'}</span>
            </div>
            <h3 class="product-name">${watch.name}</h3>
            <div class="watch-movement-tag">⚙ ${movementInfo}</div>
            
            <div class="product-meta">
              <span class="product-price">${formatMoney(watch.price, watch.currency)}</span>
              <button class="btn-add-bag" data-id="${watch.id}" title="Quick Add to Bag">
                <span>+</span> Add
              </button>
            </div>

            <!-- View Details Button -->
            <div class="watch-card-actions">
              <button class="btn-view-details" data-id="${watch.id}">
                View Details
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach Watch Card Event Listeners
    el.watchesProductGrid.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.wishlist-toggle-btn') || e.target.closest('.btn-add-bag') || e.target.closest('.btn-view-details')) return;
        const productId = card.dataset.id;
        openProductModal(productId);
      });
    });

    // View Details Buttons
    el.watchesProductGrid.querySelectorAll('.btn-view-details').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        openProductModal(id);
      });
    });

    // Wishlist Buttons
    el.watchesProductGrid.querySelectorAll('.wishlist-toggle-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        const res = await window.API.toggleWishlist(id);
        if (res.success) {
          state.wishlist = res.wishlist;
          btn.classList.toggle('active', res.active);
          showToast(res.message, res.active ? 'heart' : 'sparkles');
        }
      });
    });

    // Add to Bag Buttons
    el.watchesProductGrid.querySelectorAll('.btn-add-bag').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        const res = await window.API.addToCart(id, 1);
        if (res.success) {
          state.cart = res.data;
          updateBagBadge();
          showToast(res.message, 'bag');
        }
      });
    });
  }

  function resetAllWatchFilters() {
    state.watchFilters = {
      type: 'all',
      brand: 'all',
      priceRange: 'all',
      sort: 'featured'
    };

    if (el.watchTypeFilter) el.watchTypeFilter.value = 'all';
    if (el.watchBrandFilter) el.watchBrandFilter.value = 'all';
    if (el.watchPriceFilter) el.watchPriceFilter.value = 'all';
    if (el.watchSortFilter) el.watchSortFilter.value = 'featured';

    el.quickPills.forEach(pill => {
      pill.classList.toggle('active', pill.dataset.pillType === 'all');
    });

    renderWatchesCollection();
    showToast('Filters reset to vault default.', 'sparkles');
  }

  // ==========================================
  // MODAL HANDLERS
  // ==========================================
  function openModal(contentHtml) {
    el.modalContent.innerHTML = contentHtml;
    el.modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    el.modalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ==========================================
  // CATEGORIES MODAL (Bottom Navigation Tab)
  // ==========================================
  function openCategoriesModal() {
    const modalHtml = `
      <div class="modal-close-handle" id="modalDragClose"></div>
      <button class="modal-close-x" id="modalCloseBtn">${window.ICONS.close}</button>
      
      <div style="text-align: center; margin-bottom: 18px;">
        <span style="font-size: 10px; letter-spacing: 3px; color: var(--gold-light); text-transform: uppercase;">Curated Collections</span>
        <h2 style="font-family: 'Cinzel', serif; font-size: 20px; color: #fff; margin-top: 4px;">Explore Categories</h2>
      </div>

      <div class="category-modal-grid">
        ${state.categories.map(cat => {
          const isActive = (state.currentView === 'watches' && cat.id === 'watches') || (state.currentView === 'home' && state.activeCategory === cat.id);
          const iconSvg = window.ICONS[cat.icon] || window.ICONS.sparkles;
          return `
            <div class="category-modal-card ${isActive ? 'active' : ''}" data-id="${cat.id}">
              ${iconSvg}
              <div class="cat-modal-name">${cat.name}</div>
              <div class="cat-modal-desc">${cat.tagline}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    openModal(modalHtml);

    document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
    document.getElementById('modalDragClose')?.addEventListener('click', closeModal);

    el.modalContent.querySelectorAll('.category-modal-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        closeModal();
        if (id === 'watches') {
          showWatchesPage();
        } else {
          showHomePage(id);
        }
      });
    });
  }

  // ==========================================
  // AUTHENTICATION MODAL (LOGIN & SIGN UP)
  // ==========================================
  function openAuthModal(initialTab = 'login') {
    let currentTab = initialTab;

    function renderAuthContent() {
      return `
        <div class="modal-close-handle" id="modalDragClose"></div>
        <button class="modal-close-x" id="modalCloseBtn">${window.ICONS.close}</button>
        
        <div class="auth-card">
          <div class="auth-header-section">
            <span class="auth-badge">${window.ICONS.shield} Private Sanctuary</span>
            <h2 class="auth-title">ZEVORA ATELIER</h2>
            <p class="auth-subtitle">
              ${currentTab === 'login' 
                ? 'Sign in to access your private client portfolio, orders, and concierge.' 
                : 'Apply for distinguished membership to unlock bespoke acquisitions.'}
            </p>
          </div>

          <!-- Auth Tab Switcher -->
          <div class="auth-nav-tabs">
            <button class="auth-tab-btn ${currentTab === 'login' ? 'active' : ''}" id="authTabLogin">
              Sign In
            </button>
            <button class="auth-tab-btn ${currentTab === 'signup' ? 'active' : ''}" id="authTabSignup">
              Create Account
            </button>
          </div>

          <div id="authAlertBox"></div>

          ${currentTab === 'login' ? renderLoginForm() : renderSignupForm()}

          <div class="auth-footer-switch">
            ${currentTab === 'login'
              ? `New to Zevora? <span class="auth-switch-link" id="authSwitchToSignup">Create Account</span>`
              : `Already have an account? <span class="auth-switch-link" id="authSwitchToLogin">Sign In</span>`
            }
          </div>
        </div>
      `;
    }

    function renderLoginForm() {
      return `
        <form class="auth-form" id="loginForm">
          <div class="auth-field">
            <label class="auth-label">Email Address</label>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">${window.ICONS.mail}</span>
              <input type="email" id="loginEmail" class="auth-input" placeholder="client@zevora-couture.com" required autocomplete="email">
            </div>
          </div>

          <div class="auth-field">
            <div class="auth-label">
              <span>Password</span>
            </div>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">${window.ICONS.lock}</span>
              <input type="password" id="loginPassword" class="auth-input has-toggle" placeholder="••••••••••••" required autocomplete="current-password">
              <button type="button" class="password-toggle-btn" id="toggleLoginPassword" aria-label="Toggle password visibility">
                ${window.ICONS.eye}
              </button>
            </div>
          </div>

          <div class="auth-options-row">
            <label class="auth-checkbox-label">
              <input type="checkbox" id="rememberMe">
              <span>Remember me</span>
            </label>
            <a class="auth-forgot-link" id="forgotPasswordLink">Forgot password?</a>
          </div>

          <button type="submit" class="btn-luxury-primary auth-submit-btn" id="loginSubmitBtn">
            Sign In to Vault
          </button>
        </form>
      `;
    }

    function renderSignupForm() {
      return `
        <form class="auth-form" id="signupForm">
          <div class="auth-field">
            <label class="auth-label">Full Name</label>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">${window.ICONS.user}</span>
              <input type="text" id="signupName" class="auth-input" placeholder="Alexander Vance" required autocomplete="name">
            </div>
          </div>

          <div class="auth-field">
            <label class="auth-label">Email Address</label>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">${window.ICONS.mail}</span>
              <input type="email" id="signupEmail" class="auth-input" placeholder="client@zevora-couture.com" required autocomplete="email">
            </div>
          </div>

          <div class="auth-field">
            <label class="auth-label">Phone Number</label>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">${window.ICONS.phone}</span>
              <input type="tel" id="signupPhone" class="auth-input" placeholder="+1 (212) 555-0198" required autocomplete="tel">
            </div>
          </div>

          <div class="auth-field">
            <label class="auth-label">Password (Min. 6 Characters)</label>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">${window.ICONS.lock}</span>
              <input type="password" id="signupPassword" class="auth-input has-toggle" placeholder="••••••••••••" minlength="6" required autocomplete="new-password">
              <button type="button" class="password-toggle-btn" id="toggleSignupPassword" aria-label="Toggle password visibility">
                ${window.ICONS.eye}
              </button>
            </div>
          </div>

          <div class="auth-field">
            <label class="auth-label">Confirm Password</label>
            <div class="auth-input-wrap">
              <span class="auth-input-icon">${window.ICONS.lock}</span>
              <input type="password" id="signupConfirmPassword" class="auth-input has-toggle" placeholder="••••••••••••" minlength="6" required autocomplete="new-password">
              <button type="button" class="password-toggle-btn" id="toggleConfirmPassword" aria-label="Toggle confirm password visibility">
                ${window.ICONS.eye}
              </button>
            </div>
          </div>

          <button type="submit" class="btn-luxury-primary auth-submit-btn" id="signupSubmitBtn">
            Create Account
          </button>
        </form>
      `;
    }

    function setupAuthEvents() {
      document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
      document.getElementById('modalDragClose')?.addEventListener('click', closeModal);

      // Tab switcher
      document.getElementById('authTabLogin')?.addEventListener('click', () => {
        currentTab = 'login';
        openAuthModal(currentTab);
      });
      document.getElementById('authTabSignup')?.addEventListener('click', () => {
        currentTab = 'signup';
        openAuthModal(currentTab);
      });
      document.getElementById('authSwitchToSignup')?.addEventListener('click', () => {
        currentTab = 'signup';
        openAuthModal(currentTab);
      });
      document.getElementById('authSwitchToLogin')?.addEventListener('click', () => {
        currentTab = 'login';
        openAuthModal(currentTab);
      });

      // Show/Hide password toggles
      setupPasswordToggle('toggleLoginPassword', 'loginPassword');
      setupPasswordToggle('toggleSignupPassword', 'signupPassword');
      setupPasswordToggle('toggleConfirmPassword', 'signupConfirmPassword');

      // Forgot password link
      document.getElementById('forgotPasswordLink')?.addEventListener('click', async () => {
        const email = document.getElementById('loginEmail')?.value.trim();
        if (!email) {
          showAuthError('Please enter your registered email address first.');
          document.getElementById('loginEmail')?.focus();
          return;
        }
        const res = await window.API.forgotPassword(email);
        showToast(res.message, 'shield');
      });

      // Login form submission
      document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = document.getElementById('loginSubmitBtn');
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const rememberMe = document.getElementById('rememberMe')?.checked || false;

        submitBtn.disabled = true;
        submitBtn.textContent = 'Verifying Credentials...';

        try {
          const res = await window.API.login(email, password, rememberMe);
          if (res.success) {
            state.user = res.user;
            if (el.vipStatusText) {
              el.vipStatusText.textContent = `${res.user.name} (${res.user.tier || 'Private Client'})`;
            }
            showToast(`Welcome, ${res.user.name}`, 'sparkles');
            closeModal();
            openAccountModal();
          } else {
            showAuthError(res.error || 'Authentication failed. Please verify credentials.');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sign In to Vault';
          }
        } catch (err) {
          showAuthError('Communication error. Please verify network access.');
          submitBtn.disabled = false;
          submitBtn.textContent = 'Sign In to Vault';
        }
      });

      // Signup form submission
      document.getElementById('signupForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = document.getElementById('signupSubmitBtn');
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const phone = document.getElementById('signupPhone').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;

        // Validation
        if (password.length < 6) {
          showAuthError('Password must be at least 6 characters in length.');
          return;
        }
        if (password !== confirmPassword) {
          showAuthError('Password confirmation does not match.');
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Registering Account...';

        try {
          const res = await window.API.signup({ name, email, phone, password, confirmPassword });
          if (res.success) {
            state.user = res.user;
            if (el.vipStatusText) {
              el.vipStatusText.textContent = `${res.user.name} (${res.user.tier || 'Private Client'})`;
            }
            showToast('Account created successfully!', 'shield');
            closeModal();
            openAccountModal();
          } else {
            showAuthError(res.error || 'Registration failed.');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Create Account';
          }
        } catch (err) {
          showAuthError('Registration communication error.');
          submitBtn.disabled = false;
          submitBtn.textContent = 'Create Account';
        }
      });
    }

    function setupPasswordToggle(btnId, inputId) {
      const btn = document.getElementById(btnId);
      const input = document.getElementById(inputId);
      if (!btn || !input) return;

      btn.addEventListener('click', () => {
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        btn.innerHTML = isPassword ? window.ICONS.eyeOff : window.ICONS.eye;
      });
    }

    function showAuthError(msg) {
      const box = document.getElementById('authAlertBox');
      if (box) {
        box.innerHTML = `<div class="auth-error-banner">${msg}</div>`;
      } else {
        showToast(msg, 'shield');
      }
    }

    openModal(renderAuthContent());
    setupAuthEvents();
  }

  // ==========================================
  // ACCOUNT / VIP LOUNGE MODAL
  // ==========================================
  async function openAccountModal() {
    // If logged out: show Login and Sign Up
    if (!state.user) {
      openAuthModal('login');
      return;
    }

    // If logged in: fetch fresh user data & orders
    let orders = [];
    try {
      const ordersRes = await window.API.getOrders();
      if (ordersRes.success) orders = ordersRes.data;
    } catch (e) {}

    const user = state.user;
    const initials = user.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'ZC';

    const ordersHtml = orders.map(o => `
      <div style="background: rgba(18,19,26,0.85); border: 1px solid var(--border-subtle); border-radius: 8px; padding: 12px; margin-bottom: 10px;">
        <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; margin-bottom: 4px;">
          <span style="color: var(--gold-light);">${o.id}</span>
          <span style="color: #fff;">${formatMoney(o.total)}</span>
        </div>
        <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 4px;">
          ${new Date(o.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })} • ${o.status}
        </div>
        <div style="font-size: 10px; color: var(--gold-primary);">
          Courier: ${o.trackingNumber} (${o.deliveryType})
        </div>
      </div>
    `).join('') || '<p style="font-size: 12px; color: var(--text-muted);">No prior acquisitions recorded under this client portfolio.</p>';

    const modalHtml = `
      <div class="modal-close-handle" id="modalDragClose"></div>
      <button class="modal-close-x" id="modalCloseBtn">${window.ICONS.close}</button>
      
      <div class="account-profile-card">
        <div class="account-avatar-banner">
          <div class="account-avatar-circle">${initials}</div>
          <h2 class="account-user-name">${user.name}</h2>
          <div class="account-user-email">${user.email}</div>
          <span class="auth-badge" style="margin-top: 8px;">${user.tier || 'Private Client'}</span>
        </div>

        <div class="account-info-grid">
          <div class="account-info-tile">
            <span class="account-tile-label">Client Name</span>
            <span class="account-tile-val">${user.name}</span>
          </div>
          <div class="account-info-tile">
            <span class="account-tile-label">Telephone</span>
            <span class="account-tile-val">${user.phone || 'Verified Private Line'}</span>
          </div>
          <div class="account-info-tile">
            <span class="account-tile-label">Registered Email</span>
            <span class="account-tile-val">${user.email}</span>
          </div>
          <div class="account-info-tile">
            <span class="account-tile-label">Dedicated Concierge</span>
            <span class="account-tile-val" style="color: var(--gold-light);">${user.concierge || 'Lady Vivienne Thorne'}</span>
          </div>
        </div>

        <h4 style="font-family: 'Cinzel', serif; font-size: 14px; color: #fff; margin: 20px 0 10px; letter-spacing: 1px;">
          Acquisition Dossiers
        </h4>
        ${ordersHtml}

        <div class="account-actions-row">
          <button class="btn-logout" id="accountLogoutBtn">
            <span>${window.ICONS.logout}</span>
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    `;

    openModal(modalHtml);

    document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
    document.getElementById('modalDragClose')?.addEventListener('click', closeModal);

    // Logout Button Handler
    document.getElementById('accountLogoutBtn')?.addEventListener('click', async () => {
      await window.API.logout();
      state.user = null;
      if (el.vipStatusText) {
        el.vipStatusText.textContent = 'Private Client Access';
      }
      showToast('You have been signed out.', 'shield');
      closeModal();
    });
  }

  // ==========================================
  // PRODUCT / WATCH DETAIL MODAL
  // ==========================================
  async function openProductModal(productId) {
    const res = await window.API.getProduct(productId);
    if (!res.success) return;
    const p = res.data;
    const isWishlisted = state.wishlist.includes(p.id);
    const isWatch = p.category === 'watches';

    const specsHtml = Object.entries(p.specs || {}).map(([key, val]) => `
      <div class="spec-row">
        <span class="spec-label">${key}</span>
        <span class="spec-val">${val}</span>
      </div>
    `).join('');

    const modalHtml = `
      <div class="modal-close-handle" id="modalDragClose"></div>
      <button class="modal-close-x" id="modalCloseBtn">${window.ICONS.close}</button>
      
      <div class="detail-gallery">
        <img src="${p.image}" class="detail-img" alt="${p.name}" onerror="this.onerror=null; this.src='${WATCH_SVG_FALLBACK}';">
        <span class="product-badge" style="top: 14px; left: 14px;">${p.badge || 'Haute Horlogerie'}</span>
        ${isWatch && p.watchTypeLabel ? `<span class="watch-card-type-badge" style="top: 14px; right: 14px; bottom: auto; left: auto;">${p.watchTypeLabel}</span>` : ''}
      </div>

      <div class="detail-price-row">
        <div>
          <span style="font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: var(--gold-primary); font-weight: 600;">
            ${p.categoryName} ${isWatch ? '• Haute Horlogerie' : ''}
          </span>
          <h2 class="detail-title">${p.name}</h2>
          ${isWatch && p.brand ? `<div style="font-size: 11px; color: var(--text-gold); font-weight: 600; margin-top: 2px;">👑 ${p.brand}</div>` : ''}
        </div>
        <div class="detail-price">${formatMoney(p.price, p.currency)}</div>
      </div>

      <p class="detail-desc">${p.description}</p>

      <div class="spec-table">
        <div style="font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: var(--gold-light); font-weight: 600; margin-bottom: 8px;">
          ${isWatch ? 'Horological & Mechanical Specifications' : 'Artisan Specifications'}
        </div>
        ${specsHtml}
      </div>

      <div style="display: flex; gap: 12px; margin-top: 14px;">
        <button class="btn-luxury-outline" id="modalWishlistBtn" style="padding: 12px 16px;">
          <span style="width: 18px; height: 18px; display: inline-flex;">${window.ICONS.heart}</span>
        </button>
        <button class="btn-luxury-primary" id="modalAddBagBtn" style="flex-grow: 1;">
          Add to Shopping Bag
        </button>
      </div>

      <div style="display: flex; align-items: center; justify-content: center; gap: 16px; margin-top: 18px; font-size: 11px; color: var(--text-muted);">
        <span style="display: flex; align-items: center; gap: 4px;">
          <span style="color: var(--gold-primary);">${window.ICONS.shield}</span> ${isWatch ? 'Swiss Horology Certified' : 'Geneva Authenticated'}
        </span>
        <span style="display: flex; align-items: center; gap: 4px;">
          <span style="color: var(--gold-primary);">${window.ICONS.delivery}</span> Armored Vault Courier
        </span>
      </div>
    `;

    openModal(modalHtml);

    document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
    document.getElementById('modalDragClose')?.addEventListener('click', closeModal);

    const modalWishBtn = document.getElementById('modalWishlistBtn');
    if (isWishlisted) modalWishBtn.style.color = 'var(--gold-primary)';

    modalWishBtn?.addEventListener('click', async () => {
      const wishRes = await window.API.toggleWishlist(p.id);
      if (wishRes.success) {
        state.wishlist = wishRes.wishlist;
        modalWishBtn.style.color = wishRes.active ? 'var(--gold-primary)' : '';
        showToast(wishRes.message, wishRes.active ? 'heart' : 'sparkles');
        if (state.currentView === 'watches') {
          renderWatchesCollection();
        } else {
          renderProducts();
        }
      }
    });

    document.getElementById('modalAddBagBtn')?.addEventListener('click', async () => {
      const bagRes = await window.API.addToCart(p.id, 1);
      if (bagRes.success) {
        state.cart = bagRes.data;
        updateBagBadge();
        showToast(bagRes.message, 'bag');
        closeModal();
      }
    });
  }

  // ==========================================
  // SHOPPING BAG DRAWER MODAL
  // ==========================================
  async function openBagModal() {
    const res = await window.API.getCart();
    if (!res.success) return;
    state.cart = res.data;
    const { items, subtotal, tax, conciergeDelivery, complimentaryShipping, total } = state.cart;

    let itemsHtml = '';
    if (!items || items.length === 0) {
      itemsHtml = `
        <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
          <div style="width: 48px; height: 48px; margin: 0 auto 10px; color: var(--gold-border);">${window.ICONS.bag}</div>
          <p style="font-family: 'Cinzel', serif; color: var(--gold-light); font-size: 16px;">Your Shopping Bag is Empty</p>
          <p style="font-size: 12px; margin-top: 4px;">Explore our rare timepieces and handcrafted jewels.</p>
        </div>
      `;
    } else {
      itemsHtml = `
        <div class="cart-items-list">
          ${items.map(item => `
            <div class="cart-item-card" data-id="${item.product.id}">
              <img src="${item.product.image}" class="cart-item-img" alt="${item.product.name}" onerror="this.onerror=null; this.src='${WATCH_SVG_FALLBACK}';">
              <div class="cart-item-details">
                <div>
                  <h4 class="cart-item-name">${item.product.name}</h4>
                  <div class="cart-item-price">${formatMoney(item.product.price)}</div>
                </div>
                <div class="cart-item-qty">
                  <button class="qty-btn" data-action="dec" data-id="${item.product.id}">-</button>
                  <span style="font-size: 12px; font-weight: 600; min-width: 16px; text-align: center;">${item.quantity}</span>
                  <button class="qty-btn" data-action="inc" data-id="${item.product.id}">+</button>
                  <button class="qty-btn" data-action="del" data-id="${item.product.id}" style="margin-left: auto; color: #ff6b6b;" title="Remove">✕</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="cart-breakdown">
          <div class="breakdown-row">
            <span>Subtotal</span>
            <span style="color: #fff;">${formatMoney(subtotal)}</span>
          </div>
          <div class="breakdown-row">
            <span>Estimated Luxury Duties & Taxes</span>
            <span style="color: #fff;">${formatMoney(tax)}</span>
          </div>
          <div class="breakdown-row">
            <span>Insured White-Glove Courier</span>
            <span style="color: ${complimentaryShipping ? 'var(--gold-light)' : '#fff'};">
              ${complimentaryShipping ? 'COMPLIMENTARY' : formatMoney(conciergeDelivery)}
            </span>
          </div>
          <div class="breakdown-total">
            <span>Grand Total</span>
            <span>${formatMoney(total)}</span>
          </div>
        </div>

        <button class="btn-luxury-primary" id="proceedCheckoutBtn" style="width: 100%; margin-top: 8px;">
          Proceed to VIP Checkout
        </button>
      `;
    }

    const modalHtml = `
      <div class="modal-close-handle" id="modalDragClose"></div>
      <button class="modal-close-x" id="modalCloseBtn">${window.ICONS.close}</button>
      <h3 style="font-family: 'Cinzel', serif; font-size: 18px; color: #fff; margin-bottom: 18px; letter-spacing: 2px;">
        SHOPPING BAG (${state.cart.itemCount || 0})
      </h3>
      ${itemsHtml}
    `;

    openModal(modalHtml);

    document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
    document.getElementById('modalDragClose')?.addEventListener('click', closeModal);

    // Quantity modifiers
    el.modalContent.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        const action = btn.dataset.action;
        const currentItem = items.find(i => i.product.id === id);

        if (action === 'del') {
          await window.API.removeFromCart(id);
        } else if (action === 'dec') {
          await window.API.updateCartItem(id, currentItem.quantity - 1);
        } else if (action === 'inc') {
          await window.API.updateCartItem(id, currentItem.quantity + 1);
        }

        const updated = await window.API.getCart();
        state.cart = updated.data;
        updateBagBadge();
        openBagModal();
      });
    });

    document.getElementById('proceedCheckoutBtn')?.addEventListener('click', openCheckoutModal);
  }

  // ==========================================
  // VIP CHECKOUT MODAL
  // ==========================================
  function openCheckoutModal() {
    if (!state.user) {
      showToast('Please sign in to proceed with secure vault checkout.', 'shield');
      openAuthModal('login');
      return;
    }

    const { total } = state.cart;
    const user = state.user || {};
    const addr = user.savedAddress || {};

    const modalHtml = `
      <div class="modal-close-handle" id="modalDragClose"></div>
      <button class="modal-close-x" id="modalCloseBtn">${window.ICONS.close}</button>
      
      <div style="text-align: center; margin-bottom: 20px;">
        <span style="font-size: 10px; letter-spacing: 3px; color: var(--gold-light); text-transform: uppercase;">Zevora Private Client</span>
        <h2 style="font-family: 'Cinzel', serif; font-size: 20px; color: #fff; margin-top: 4px;">Concierge Checkout</h2>
      </div>

      <form id="checkoutForm">
        <div style="margin-bottom: 16px;">
          <label style="display: block; font-size: 11px; text-transform: uppercase; color: var(--gold-light); margin-bottom: 6px;">Client Name</label>
          <input type="text" id="custName" value="${user.name}" required 
            style="width: 100%; padding: 10px 14px; background: rgba(255,255,255,0.06); border: 1px solid var(--border-subtle); border-radius: 8px; color: #fff; font-size: 13px; outline: none;">
        </div>

        <div style="margin-bottom: 16px;">
          <label style="display: block; font-size: 11px; text-transform: uppercase; color: var(--gold-light); margin-bottom: 6px;">Delivery Destination</label>
          <input type="text" id="custStreet" value="${addr.street || '740 Park Avenue, Penthouse B'}" required 
            style="width: 100%; padding: 10px 14px; background: rgba(255,255,255,0.06); border: 1px solid var(--border-subtle); border-radius: 8px; color: #fff; font-size: 13px; outline: none; margin-bottom: 8px;">
          <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 8px;">
            <input type="text" id="custCity" value="${addr.city || 'Geneva'}, ${addr.state || 'GE'}" required 
              style="width: 100%; padding: 10px 14px; background: rgba(255,255,255,0.06); border: 1px solid var(--border-subtle); border-radius: 8px; color: #fff; font-size: 13px; outline: none;">
            <input type="text" id="custZip" value="${addr.postalCode || '1204'}" required 
              style="width: 100%; padding: 10px 14px; background: rgba(255,255,255,0.06); border: 1px solid var(--border-subtle); border-radius: 8px; color: #fff; font-size: 13px; outline: none;">
          </div>
        </div>

        <div style="margin-bottom: 18px;">
          <label style="display: block; font-size: 11px; text-transform: uppercase; color: var(--gold-light); margin-bottom: 6px;">Preferred Delivery Protocol</label>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <label style="display: flex; align-items: center; gap: 10px; background: rgba(212,175,55,0.08); border: 1px solid var(--gold-border); padding: 10px 14px; border-radius: 8px; cursor: pointer;">
              <input type="radio" name="deliveryProtocol" value="Armored Private Courier" checked style="accent-color: var(--gold-primary);">
              <div>
                <div style="font-size: 12px; font-weight: 600; color: #fff;">Armored Private Courier (Hand Delivered)</div>
                <div style="font-size: 10px; color: var(--text-muted);">Complimentary armed escort & insured custody transfer</div>
              </div>
            </label>
            <label style="display: flex; align-items: center; gap: 10px; background: rgba(255,255,255,0.03); border: 1px solid var(--border-subtle); padding: 10px 14px; border-radius: 8px; cursor: pointer;">
              <input type="radio" name="deliveryProtocol" value="Geneva Atelier Vault Pickup" style="accent-color: var(--gold-primary);">
              <div>
                <div style="font-size: 12px; font-weight: 600; color: #fff;">Private Vault Pickup in Geneva</div>
                <div style="font-size: 10px; color: var(--text-muted);">Personal salon reception with champagne presentation</div>
              </div>
            </label>
          </div>
        </div>

        <div style="background: rgba(18,19,26,0.9); border: 1px solid var(--gold-border); border-radius: 12px; padding: 14px; margin-bottom: 20px;">
          <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 6px;">
            <span style="color: var(--text-muted);">Authorized Account:</span>
            <span style="color: var(--gold-light); font-weight: 600;">Obsidian Vault #8842</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 16px; font-weight: 700;">
            <span style="font-family: 'Cinzel', serif;">Total Settlement:</span>
            <span style="color: var(--gold-light); font-family: 'Cinzel', serif;">${formatMoney(total)}</span>
          </div>
        </div>

        <button type="submit" class="btn-luxury-primary" id="confirmOrderBtn" style="width: 100%;">
          Authorize Transaction & Secure Order
        </button>
      </form>
    `;

    openModal(modalHtml);

    document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
    document.getElementById('modalDragClose')?.addEventListener('click', closeModal);

    document.getElementById('checkoutForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('confirmOrderBtn');
      submitBtn.textContent = 'Engaging Geneva Concierge Vault...';
      submitBtn.disabled = true;

      const payload = {
        shippingDetails: {
          recipient: document.getElementById('custName').value,
          street: document.getElementById('custStreet').value,
          city: document.getElementById('custCity').value,
          postalCode: document.getElementById('custZip').value,
          email: user.email
        },
        deliveryOption: document.querySelector('input[name="deliveryProtocol"]:checked').value
      };

      try {
        const orderRes = await window.API.checkout(payload);
        if (orderRes.success) {
          state.cart = { items: [], subtotal: 0, total: 0, itemCount: 0 };
          updateBagBadge();
          openOrderConfirmation(orderRes.data);
        } else {
          showToast(orderRes.error || 'Transaction Failed', 'shield');
          submitBtn.textContent = 'Authorize Transaction & Secure Order';
          submitBtn.disabled = false;
        }
      } catch (err) {
        showToast('Checkout communication error', 'shield');
        submitBtn.disabled = false;
      }
    });
  }

  // ==========================================
  // ORDER CONFIRMATION MODAL
  // ==========================================
  function openOrderConfirmation(order) {
    const modalHtml = `
      <div class="modal-close-handle" id="modalDragClose"></div>
      <button class="modal-close-x" id="modalCloseBtn">${window.ICONS.close}</button>
      
      <div style="text-align: center; padding: 20px 10px;">
        <div style="width: 56px; height: 56px; margin: 0 auto 16px; color: var(--gold-primary); filter: drop-shadow(0 0 12px var(--gold-glow));">
          ${window.ICONS.check}
        </div>
        <span style="font-size: 11px; letter-spacing: 3px; color: var(--gold-light); text-transform: uppercase;">Transaction Authorized</span>
        <h2 style="font-family: 'Cinzel', serif; font-size: 22px; color: #fff; margin: 6px 0 14px;">Acquisition Confirmed</h2>
        <p style="font-size: 13px; color: #c2c4ce; max-width: 340px; margin: 0 auto 20px; line-height: 1.6;">
          Your order <strong>${order.id}</strong> has been secured in our private register. A white-glove vault concierge has been assigned.
        </p>

        <div style="background: rgba(18,19,26,0.95); border: 1px solid var(--gold-border); border-radius: 12px; padding: 16px; text-align: left; margin-bottom: 24px;">
          <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 8px;">
            <span style="color: var(--text-muted);">Tracking Dossier:</span>
            <span style="color: var(--gold-light); font-weight: 600;">${order.trackingNumber}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 8px;">
            <span style="color: var(--text-muted);">Delivery Method:</span>
            <span style="color: #fff;">${order.deliveryType}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 8px;">
            <span style="font-family: 'Cinzel', serif;">Settled Total:</span>
            <span style="color: var(--gold-light); font-family: 'Cinzel', serif;">${formatMoney(order.total)}</span>
          </div>
        </div>

        <button class="btn-luxury-primary" id="continueShoppingBtn" style="width: 100%;">
          Return to Collections
        </button>
      </div>
    `;

    openModal(modalHtml);

    document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
    document.getElementById('modalDragClose')?.addEventListener('click', closeModal);
    document.getElementById('continueShoppingBtn')?.addEventListener('click', () => {
      closeModal();
      showHomePage();
    });
  }

  // ==========================================
  // WISHLIST MODAL
  // ==========================================
  async function openWishlistModal() {
    const res = await window.API.getWishlist();
    if (!res.success) return;
    const wishlistItems = res.data;

    let itemsHtml = '';
    if (wishlistItems.length === 0) {
      itemsHtml = `
        <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
          <div style="width: 48px; height: 48px; margin: 0 auto 10px; color: var(--gold-border);">${window.ICONS.heart}</div>
          <p style="font-family: 'Cinzel', serif; color: var(--gold-light); font-size: 16px;">No Saved Creations</p>
          <p style="font-size: 12px; margin-top: 4px;">Tap the heart icon on any masterpiece to curate your private collection.</p>
        </div>
      `;
    } else {
      itemsHtml = `
        <div class="cart-items-list">
          ${wishlistItems.map(p => `
            <div class="cart-item-card" data-id="${p.id}">
              <img src="${p.image}" class="cart-item-img" alt="${p.name}" onerror="this.onerror=null; this.src='${WATCH_SVG_FALLBACK}';">
              <div class="cart-item-details">
                <div>
                  <h4 class="cart-item-name">${p.name}</h4>
                  <div class="cart-item-price">${formatMoney(p.price)}</div>
                </div>
                <div style="display: flex; gap: 8px; margin-top: 6px;">
                  <button class="btn-add-bag" data-id="${p.id}" style="padding: 4px 10px;">
                    Move to Bag
                  </button>
                  <button class="qty-btn" data-remove-wish="${p.id}" style="color: #ff6b6b;" title="Remove">✕</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    const modalHtml = `
      <div class="modal-close-handle" id="modalDragClose"></div>
      <button class="modal-close-x" id="modalCloseBtn">${window.ICONS.close}</button>
      <h3 style="font-family: 'Cinzel', serif; font-size: 18px; color: #fff; margin-bottom: 18px; letter-spacing: 2px;">
        PRIVATE WISHLIST (${wishlistItems.length})
      </h3>
      ${itemsHtml}
    `;

    openModal(modalHtml);

    document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
    document.getElementById('modalDragClose')?.addEventListener('click', closeModal);

    el.modalContent.querySelectorAll('[data-remove-wish]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.removeWish;
        const toggleRes = await window.API.toggleWishlist(id);
        if (toggleRes.success) {
          state.wishlist = toggleRes.wishlist;
          if (state.currentView === 'watches') {
            renderWatchesCollection();
          } else {
            renderProducts();
          }
          openWishlistModal();
        }
      });
    });

    el.modalContent.querySelectorAll('.btn-add-bag').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        const addRes = await window.API.addToCart(id, 1);
        if (addRes.success) {
          state.cart = addRes.data;
          updateBagBadge();
          showToast(addRes.message, 'bag');
        }
      });
    });
  }

  // ==========================================
  // EVENT LISTENERS SETUP
  // ==========================================
  function setupEventListeners() {
    // 1. WATCHES ATELIER BUTTON ON HOMEPAGE (Requirements 1 & 2)
    el.heroWatchesBtn?.addEventListener('click', () => {
      showWatchesPage();
    });

    // 2. BACK TO HOME BUTTONS ON WATCHES PAGE (Requirement 6)
    el.watchesBackHomeBtn?.addEventListener('click', () => {
      showHomePage();
    });
    el.watchesBottomBackBtn?.addEventListener('click', () => {
      showHomePage();
    });

    // Brand Logo click returns to Home
    el.brandLogo?.addEventListener('click', () => {
      showHomePage();
    });

    // Hero Explore Collections button
    el.heroExploreBtn?.addEventListener('click', () => {
      document.querySelector('.section-header')?.scrollIntoView({ behavior: 'smooth' });
    });

    // 3. WATCHES FILTERS CHANGE LISTENERS (Requirement 5)
    el.watchTypeFilter?.addEventListener('change', (e) => {
      state.watchFilters.type = e.target.value;
      // sync quick pills
      el.quickPills.forEach(pill => {
        pill.classList.toggle('active', pill.dataset.pillType === state.watchFilters.type);
      });
      renderWatchesCollection();
    });

    el.watchBrandFilter?.addEventListener('change', (e) => {
      state.watchFilters.brand = e.target.value;
      renderWatchesCollection();
    });

    el.watchPriceFilter?.addEventListener('change', (e) => {
      state.watchFilters.priceRange = e.target.value;
      renderWatchesCollection();
    });

    el.watchSortFilter?.addEventListener('change', (e) => {
      state.watchFilters.sort = e.target.value;
      renderWatchesCollection();
    });

    // Reset Filters button
    el.resetWatchFiltersBtn?.addEventListener('click', resetAllWatchFilters);

    // Quick filter pills
    el.quickPills.forEach(pill => {
      pill.addEventListener('click', () => {
        el.quickPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.watchFilters.type = pill.dataset.pillType;
        if (el.watchTypeFilter) el.watchTypeFilter.value = state.watchFilters.type;
        renderWatchesCollection();
      });
    });

    // Search toggle & input
    el.searchToggle?.addEventListener('click', () => {
      el.searchContainer.classList.toggle('active');
      if (el.searchContainer.classList.contains('active')) {
        el.searchInput.focus();
      }
    });

    el.searchInput?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim();
      if (state.currentView === 'watches') {
        renderWatchesCollection();
      } else {
        fetchAndRenderFilteredProducts();
      }
    });

    // Bag & Account buttons in header
    el.bagBtn?.addEventListener('click', openBagModal);
    el.accountBtn?.addEventListener('click', openAccountModal);

    // Bottom Navigation Tabs
    const tabs = [
      { element: el.tabHome, id: 'home', action: () => showHomePage('all') },
      { element: el.tabCategories, id: 'categories', action: openCategoriesModal },
      { element: el.tabWishlist, id: 'wishlist', action: openWishlistModal },
      { element: el.tabAccount, id: 'account', action: openAccountModal }
    ];

    tabs.forEach(tab => {
      if (!tab.element) return;
      tab.element.addEventListener('click', () => {
        tabs.forEach(t => t.element?.classList.remove('active'));
        tab.element.classList.add('active');
        tab.action();
      });
    });

    // Handle browser back/forward buttons
    window.addEventListener('popstate', () => {
      if (window.location.hash === '#watches') {
        showWatchesPage();
      } else {
        showHomePage();
      }
    });

    // Viewport Mode Toggle (Mobile Mockup vs Full Storefront)
    el.viewToggleBtn?.addEventListener('click', () => {
      document.body.classList.toggle('expanded-view');
      const isExpanded = document.body.classList.contains('expanded-view');
      el.viewToggleBtn.textContent = isExpanded ? 'Switch to Phone View' : 'Full-Screen View';
    });

    // Modal backdrop click to close
    el.modalBackdrop?.addEventListener('click', (e) => {
      if (e.target === el.modalBackdrop) closeModal();
    });
  }

  // Run initialization
  init();
});
