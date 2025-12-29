# ☕ Brew & Bean - Cafe Platform Demo

A comprehensive **3-Tier Cafe Platform** demonstrating architectural mastery with React, Vite, Tailwind CSS, Node.js, Express, and MongoDB.

---

## 📂 Project Structure

```
Cafe Templates/
├── cafe-landing-static/     # Tier 1: Landing Page (STATIC)
├── cafe-website-static/     # Tier 2: Business Website (STATIC)
└── cafe-admin-dynamic/      # Tier 3: Admin Dashboard (DYNAMIC)
    ├── backend/             # Express + MongoDB API
    └── frontend/            # React Dashboard
```

---

## 🎯 Tier Overview

| Tier | Name | Type | Purpose | Port |
|------|------|------|---------|------|
| 1 | Landing Page | 100% Static | Conversion/Sell | 3000 |
| 2 | Business Website | 100% Static | Brand Showcase | 3001 |
| 3 | Admin Dashboard | Dynamic | Full-Stack CRUD | 3002 (FE) / 5000 (BE) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

### 1️⃣ Tier 1: Landing Page (Static)

```bash
cd cafe-landing-static
npm install
npm run dev
```
Open: http://localhost:3000

### 2️⃣ Tier 2: Business Website (Static)

```bash
cd cafe-website-static
npm install
npm run dev
```
Open: http://localhost:3001

### 3️⃣ Tier 3: Admin Dashboard (Dynamic)

**Start the Backend (Express + MongoDB):**
```bash
cd cafe-admin-dynamic/backend
npm install
npm run dev
```
API runs on: http://localhost:5000

**Start the Frontend (React):**
```bash
cd cafe-admin-dynamic/frontend
npm install
npm run dev
```
Open: http://localhost:3002

---

## 🔐 Admin Login Credentials

```
Email:    admin@brewandbean.com
Password: admin123
```

---

## 📋 Features by Tier

### Tier 1: Landing Page
- ✅ Hero section with animated CTA
- ✅ Buy 1 Get 1 Free promotional banner
- ✅ Feature highlights (3 key points)
- ✅ Statistics showcase
- ✅ Customer testimonial
- ✅ Responsive design

### Tier 2: Business Website
- ✅ React Router navigation (Home, About, Menu, Contact)
- ✅ Static menu data from `staticMenu.js`
- ✅ Menu filtering by category
- ✅ Search functionality
- ✅ Contact form with validation (console.log only)
- ✅ About page with team profiles
- ✅ Company timeline

### Tier 3: Admin Dashboard
- ✅ JWT Authentication
- ✅ Dashboard with real-time statistics
- ✅ Menu CRUD operations (Create, Read, Update, Delete)
- ✅ Order management with status updates
- ✅ Order simulation feature
- ✅ Revenue tracking
- ✅ Popular items analytics

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite 5, Tailwind CSS 3 |
| Backend | Node.js, Express 4 |
| Database | MongoDB with Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs |
| HTTP Client | Axios |
| Routing | React Router v6 |

---

## 📡 API Endpoints (Tier 3)

### Authentication
```
POST /api/auth/login     - Login with email/password
GET  /api/auth/me        - Get current user
POST /api/auth/logout    - Logout
```

### Menu Items
```
GET    /api/menu              - Get all items
GET    /api/menu/:id          - Get single item
POST   /api/menu              - Create item
PUT    /api/menu/:id          - Update item
DELETE /api/menu/:id          - Delete item
PATCH  /api/menu/:id/toggle   - Toggle availability
```

### Orders
```
GET    /api/orders            - Get all orders
GET    /api/orders/:id        - Get single order
POST   /api/orders            - Create order
POST   /api/orders/simulate   - Simulate random order
PATCH  /api/orders/:id/status - Update order status
DELETE /api/orders/:id        - Delete order
```

### Dashboard
```
GET /api/dashboard/stats  - Get dashboard statistics
```

---

## 🎨 Design System

### Colors
```css
/* Landing & Website */
--cafe-brown: #4A2C2A
--cafe-cream: #F5E6D3
--cafe-gold: #D4A574
--cafe-dark: #2C1810

/* Admin Dashboard */
--admin-dark: #1a1a2e
--admin-accent: #6366f1
--admin-success: #10b981
--admin-warning: #f59e0b
--admin-danger: #ef4444
```

### Typography
- Display: Playfair Display
- Body: Inter

---

## 📝 Environment Variables (Tier 3 Backend)

Create `.env` in `cafe-admin-dynamic/backend/`:

```env
MONGODB_URI=mongodb://localhost:27017/cafe_admin
JWT_SECRET=your-secret-key
PORT=5000
ADMIN_EMAIL=admin@brewandbean.com
ADMIN_PASSWORD=admin123
```

---

## 🧪 Testing the Application

1. **Landing Page**: Visit http://localhost:3000 and verify all sections render
2. **Website**: Navigate through all routes (Home, About, Menu, Contact)
3. **Admin Dashboard**:
   - Login with demo credentials
   - Add/Edit/Delete menu items
   - Click "Simulate Order" to create random orders
   - Update order statuses
   - View dashboard statistics

---

## 📦 Build for Production

```bash
# Each static tier
npm run build

# Output will be in /dist folder
npm run preview  # Preview production build
```

---

## 🏗️ Architecture Highlights

### Separation of Concerns
- **Tier 1 & 2**: Zero backend dependencies, all data hardcoded
- **Tier 3**: Full MVC architecture with proper API design

### Security
- Password hashing with bcrypt
- JWT token authentication
- Protected API routes

### Scalability
- MongoDB for flexible data storage
- RESTful API design
- Component-based React architecture

---

## 📄 License

MIT License - Feel free to use this for your portfolio!

---

Built with ❤️ as a Portfolio Demo Project
