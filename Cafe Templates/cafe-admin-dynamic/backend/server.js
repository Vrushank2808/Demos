import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Import routes
import authRoutes from './routes/auth.js';
import menuRoutes from './routes/menu.js';
import orderRoutes from './routes/orders.js';
import dashboardRoutes from './routes/dashboard.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: ['http://localhost:3002', 'http://localhost:5173'],
    credentials: true
}));
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('✅ Connected to MongoDB');
        seedDatabase();
    })
    .catch((err) => {
        console.error('❌ MongoDB connection error:', err.message);
        console.log('💡 Make sure MongoDB is running locally or update MONGODB_URI in .env');
    });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Cafe Admin API is running',
        timestamp: new Date().toISOString()
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        name: 'Brew & Bean Admin API',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            menu: '/api/menu',
            orders: '/api/orders',
            dashboard: '/api/dashboard',
            health: '/api/health'
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Seed database with initial data
async function seedDatabase() {
    const MenuItem = (await import('./models/MenuItem.js')).default;
    const User = (await import('./models/User.js')).default;

    try {
        // Check if menu items exist
        const menuCount = await MenuItem.countDocuments();
        if (menuCount === 0) {
            console.log('📦 Seeding menu items...');
            await MenuItem.insertMany([
                {
                    name: 'Classic Espresso',
                    category: 'Hot Coffee',
                    price: 3.50,
                    description: 'Rich, bold espresso shot with a perfect crema',
                    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80',
                    available: true
                },
                {
                    name: 'Caramel Macchiato',
                    category: 'Hot Coffee',
                    price: 5.50,
                    description: 'Espresso with vanilla, steamed milk, and caramel drizzle',
                    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&q=80',
                    available: true
                },
                {
                    name: 'Cold Brew',
                    category: 'Cold Coffee',
                    price: 5.00,
                    description: '20-hour steeped coffee, smooth and naturally sweet',
                    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',
                    available: true
                },
                {
                    name: 'Honey Lavender Latte',
                    category: 'Specialty',
                    price: 6.50,
                    description: 'House-made lavender syrup, local honey, and oat milk',
                    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80',
                    available: true
                },
                {
                    name: 'Almond Croissant',
                    category: 'Pastries',
                    price: 4.50,
                    description: 'Buttery croissant filled with almond cream',
                    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80',
                    available: true
                }
            ]);
            console.log('✅ Menu items seeded');
        }

        // Check if admin user exists
        const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL });
        if (!adminExists) {
            console.log('👤 Creating admin user...');
            await User.create({
                name: 'Admin',
                email: process.env.ADMIN_EMAIL,
                password: process.env.ADMIN_PASSWORD,
                role: 'admin'
            });
            console.log('✅ Admin user created');
            console.log(`   Email: ${process.env.ADMIN_EMAIL}`);
            console.log(`   Password: ${process.env.ADMIN_PASSWORD}`);
        }
    } catch (error) {
        console.error('Seeding error:', error.message);
    }
}

// Start server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════╗
║         🍵 Brew & Bean Admin API                  ║
╠═══════════════════════════════════════════════════╣
║  Server running on: http://localhost:${PORT}         ║
║  Health check:      http://localhost:${PORT}/api/health
╚═══════════════════════════════════════════════════╝
  `);
});

export default app;
