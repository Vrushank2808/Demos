const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Config
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Body parser

// Database Connection
// In production, URI comes from process.env.MONGO_URI
const connectDB = async () => {
  try {
    // Mock connection for code generation context - replace with real string
    console.log('Attempting MongoDB connection...');
    // await mongoose.connect(process.env.MONGO_URI); 
    console.log('MongoDB Connected (Mock)');
  } catch (err) {
    console.error('MongoDB Connection Error:', err);
    process.exit(1);
  }
};
connectDB();

// Routes
const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');

app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);

// Health Check
app.get('/', (req, res) => {
  res.send('EduPrime API is running...');
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server Error' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});