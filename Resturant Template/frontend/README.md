# Savoria Restaurant - Frontend

A modern React frontend for the Savoria Restaurant website with customer-facing pages and admin dashboard.

## Features

- 🍽️ Menu browsing with categories
- 📅 Table reservations
- 🛒 Online ordering
- 📱 Responsive design
- ⚡ Fast performance with Vite

## Tech Stack

- React 19
- React Router DOM
- Framer Motion (animations)
- Lucide React (icons)
- Vite (build tool)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
VITE_API_URL=https://your-backend-url.vercel.app/api
```

## Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variable:
   - `VITE_API_URL`: Your deployed backend URL
4. Deploy!

The `vercel.json` is pre-configured for SPA routing.
