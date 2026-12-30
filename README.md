# ZEVORA — The Art of Premium Shopping

A full-stack luxury e-commerce mobile-first web application featuring an ultra-premium dark theme with champagne and 24K gold accents, bespoke typography, smooth glassmorphism micro-interactions, and a complete RESTful backend.

---

## 🌟 Architecture & Features

### 1. Dedicated Luxury Watches Collection (Haute Horlogerie)
- **Curated 10-Piece Vault**:
  - **Automatic Chronographs**:
    - *Obsidian Eclipse Monopusher Chronograph* ($22,800) — In-house Calibre ZV-Chrono 500
    - *Vanguard Flyback Chronograph Forged Gold* ($26,500) — Forged carbon composite with 24k gold flakes
    - *Imperium Split-Seconds Rattrapante Chronograph* ($36,200) — Twin column-wheel mechanism
  - **Tourbillons & Grand Complications**:
    - *Chronos Flying Tourbillon 18K Rose Gold* ($34,500) — Calibre ZV-88 skeletonized manual tourbillon
    - *Sovereign Bi-Axial Gyrotourbillon Platinum* ($68,000) — Spherical multi-axis cage (1 of 10)
    - *Zenith Noir Skeletonized Central Tourbillon* ($39,000) — Suspended architectural carousel
    - *Celeste Cathedral Minute Repeater & Tourbillon* ($94,000) — Dual cathedral chimes & 60s regulator
  - **Minimalist Obsidian & Gold Dress Watches**:
    - *Aethelgard Ultra-Slim 2.1mm Obsidian* ($16,200) — Natural volcanic obsidian dial
    - *Nocturne Perpetual Calendar Moonphase* ($48,900) — 122.6-year celestial accuracy
    - *Astral Aventurine Gold Dress Watch* ($14,800) — Midnight aventurine glass dial & gold mesh
- **Dedicated Watches Atelier Page View**:
  - Fully functional **"Watches Atelier"** homepage hero button navigating to the dedicated collection view.
  - Complete **"← Back to Home"** topbar and footer navigation buttons for seamless two-way routing.
  - Comprehensive luxury filter suite:
    - **Watch Type**: *All Types*, *Tourbillons (4)*, *Automatic Chronographs (3)*, *Minimalist Dress (3)*.
    - **Brand / Atelier**: *Zevora Genève*, *Zevora Vallée de Joux*, *Zevora Le Locle*, *Zevora Glashütte*, *Zevora Nyon*, *Zevora La Chaux-de-Fonds*.
    - **Price Range**: *Under $25,000*, *$25,000 – $50,000*, *Above $50,000*.
    - **Sort Order**: *Featured Complications*, *Price: Low to High*, *Price: High to Low*, *Chronometer Precision*.
  - Rich watch cards with high-res dark photography, SVG fallback dial, **"View Details"** buttons (opening full mechanical specifications), **"+ Add to Bag"** buttons, and **Wishlist** toggles.

### 2. Visual Design & Interface (Faithful to 3D Render)
- **Obsidian & 24K Gold Theme**: High-contrast dark luxury interface (`#070709`, `#0E0F13`) accented with metallic champagne gold (`#D4AF37`, `#F5E298`).
- **Brand Typography**: Editorial serif brand identity (*Cinzel* and *Playfair Display*) paired with clean geometric body text (*Montserrat*).
- **Geometric Gold Icons**: Custom vector wireframe category icons for Horology, High Jewelry, Leather Goods, and Perfumes.
- **Atmospheric Background**: Floating ambient gold ribbon meshes and dark marble depth lighting.
- **Dual Display Modes**: Toggle between an iPhone-proportioned luxury mobile frame and an expanded full-screen desktop storefront.

### 3. Professional Authentication & Client Sanctuary
- **Working Sign Up & Registration**: Full name, email, telephone, password (min. 6 chars), and confirmation. Prevents duplicate account registrations.
- **Secure Password Hashing**: Backed by Node.js cryptographic PBKDF2 with unique cryptographic salt per user.
- **Secure Session Management**: Supports persistent sessions ("Remember me") and active session validation (`GET /api/auth/me`).
- **Show/Hide Password Toggles**: Accessible eye/eye-off toggle controls on all authentication inputs.
- **Client Account Sanctuary**:
  - Unauthenticated access prompts the luxury Sign In and Create Account dialog.
  - Authenticated view displays client profile (Name, Telephone, Email, VIP Tier badge, Saved Address, and Dedicated Concierge liaison).
  - One-click **Sign Out** option that clears the vault session.

### 4. Shopping Flow & Interactivity
- **Real-time Live Search**: Instant filtering across titles, materials, descriptions, calibres, and tags.
- **Curated Category Browsing**: Bottom navigation bar features *Home*, *Categories* (opens category exploration modal), *Wishlist*, and *Account*.
- **Detailed Artisan Modal**: Inspect gemological and horological specifications.
- **Interactive Shopping Bag Drawer**: Slide-over drawer with quantity management, luxury duties calculation, and complimentary white-glove delivery thresholds.
- **Private Concierge Checkout**: Multi-step checkout simulation with armored private courier delivery, vault pickup options, and instant acquisition confirmation with tracking codes.
- **Private Wishlist**: Add/remove creations with real-time sync.

### 5. Backend & REST API
- Built with **Node.js** utilizing native HTTP architecture for zero-dependency portability (runs immediately without needing npm package installations).
- **Persistent JSON Store**: Products, categories, shopping bag state, wishlist, user accounts, and customer orders persist across sessions in the `data/` directory.

---

## 📁 Project Structure

```
E-Commerce APP/
├── server.js               # Node.js REST API & static file server (Auth + Catalog)
├── package.json            # Project metadata and start scripts
├── README.md               # Documentation & setup guide
├── zevora_mobile_ui_render.jpg # 3D Photorealistic UI render
├── data/
│   ├── products.json       # 10-piece Luxury Watches vault + High Jewelry + Leather + Perfumes
│   ├── categories.json     # Category metadata & wireframe icon keys (Perfumes)
│   ├── users.json          # Authenticated private client database (PBKDF2 hashes)
│   ├── sessions.json       # Active authenticated sessions
│   └── store.json          # Persistent database (cart, wishlist, orders)
└── public/
    ├── index.html          # Mobile-first luxury SPA shell
    ├── css/
    │   └── style.css       # Obsidian & 24K gold theme, auth styles, responsive layout
    └── js/
        ├── icons.js        # Minimal geometric gold wireframe SVG icons (Auth & Categories)
        ├── api.js          # REST API client with Bearer session auth
        └── app.js          # Reactive UI controller, auth modals, category sheet & cart
```

---

## 🚀 How to Run

### Method 1: Using Node.js directly
```bash
node server.js
```

### Method 2: Using npm
```bash
npm start
```

Once started, open your browser and navigate to:
👉 **`http://localhost:3000`**

To jump straight to the Dedicated Watches view:
👉 **`http://localhost:3000#watches`**
