# Savoria Restaurant - Backend API

Node.js/Express backend API for the Savoria Restaurant application.

## Features

- 🔐 JWT Authentication
- 🍽️ Menu management API
- 📋 Orders API
- 📅 Reservations API
- 👥 Customer management
- 📊 Analytics API
- 📧 Email notifications
- 🗄️ MongoDB database

## Tech Stack

- Node.js
- Express.js 5
- MongoDB with Mongoose
- JWT for authentication
- Nodemailer for emails
- bcryptjs for password hashing

## API Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/menu` - Get menu items
- `POST /api/orders` - Create order
- `GET /api/reservations` - Get reservations
- `POST /api/reservations` - Create reservation
- `GET /api/analytics` - Get analytics data
- `GET /api/health` - Health check

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB database (local or Atlas)
- npm or yarn

### Installation

```bash
npm install
```

### Environment Setup

Create a `.env` file based on `.env.example`:

```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-secret-key
FRONTEND_URL=https://your-frontend.vercel.app
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

## Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `FRONTEND_URL`
   - `NODE_ENV=production`
   - Email configuration (optional)
4. Deploy!

The `vercel.json` is configured for serverless deployment.

## Important Notes

- Make sure your MongoDB Atlas cluster allows connections from anywhere (0.0.0.0/0) for Vercel
- Use a strong, unique JWT_SECRET in production
- Update FRONTEND_URL with your deployed frontend URL for CORS
