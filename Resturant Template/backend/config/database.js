const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/savoria_restaurant');
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    throw error;
  }
};

// Seed default data
const seedDefaultData = async () => {
  const { User, Category, MenuItem, HeroSlide, Feature, Service, Offer, Review, Stat, TeamMember, SiteSetting } = require('../models');

  try {
    // Check if data already exists
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('📦 Database already has data, skipping seed');
      return;
    }

    console.log('🌱 Seeding default data...');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@savoria.com',
      password: hashedPassword,
      role: 'admin'
    });

    // Create categories
    const categories = await Category.insertMany([
      { name: 'Appetizers', description: 'Start your meal with our delicious appetizers', displayOrder: 1 },
      { name: 'Main Course', description: 'Hearty main dishes to satisfy your hunger', displayOrder: 2 },
      { name: 'Pasta', description: 'Authentic Italian pasta dishes', displayOrder: 3 },
      { name: 'Seafood', description: 'Fresh catches from the ocean', displayOrder: 4 },
      { name: 'Desserts', description: 'Sweet endings to your meal', displayOrder: 5 },
      { name: 'Beverages', description: 'Refreshing drinks and cocktails', displayOrder: 6 }
    ]);

    // Create menu items
    await MenuItem.insertMany([
      { category: categories[0]._id, name: 'Bruschetta', description: 'Toasted bread topped with fresh tomatoes, basil, and olive oil', price: 8.99, image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=500', isVegetarian: true, isFeatured: true, rating: 4.5 },
      { category: categories[0]._id, name: 'Calamari Fritti', description: 'Crispy fried calamari served with marinara sauce', price: 12.99, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500', rating: 4.3 },
      { category: categories[1]._id, name: 'Grilled Ribeye Steak', description: '12oz ribeye steak grilled to perfection with herb butter', price: 34.99, image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=500', isFeatured: true, rating: 4.8, spiceLevel: 1 },
      { category: categories[1]._id, name: 'Chicken Parmesan', description: 'Breaded chicken breast with marinara and melted mozzarella', price: 22.99, image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=500', rating: 4.6 },
      { category: categories[2]._id, name: 'Spaghetti Carbonara', description: 'Classic Roman pasta with eggs, pecorino cheese, and pancetta', price: 18.99, image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500', isFeatured: true, rating: 4.7 },
      { category: categories[2]._id, name: 'Fettuccine Alfredo', description: 'Creamy parmesan sauce over fresh fettuccine', price: 16.99, image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500', isVegetarian: true, rating: 4.4 },
      { category: categories[3]._id, name: 'Grilled Salmon', description: 'Atlantic salmon with lemon dill sauce and seasonal vegetables', price: 28.99, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500', isGlutenFree: true, isFeatured: true, rating: 4.9 },
      { category: categories[3]._id, name: 'Lobster Tail', description: 'Butter-poached Maine lobster tail with drawn butter', price: 45.99, image: 'https://images.unsplash.com/photo-1553247407-23251ce81f59?w=500', isGlutenFree: true, rating: 4.8 },
      { category: categories[4]._id, name: 'Tiramisu', description: 'Classic Italian dessert with espresso-soaked ladyfingers', price: 9.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500', isVegetarian: true, isFeatured: true, rating: 4.9 },
      { category: categories[4]._id, name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with molten center and vanilla ice cream', price: 10.99, image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500', isVegetarian: true, rating: 4.7 },
      { category: categories[5]._id, name: 'Italian Soda', description: 'Refreshing sparkling water with your choice of flavor', price: 4.99, image: 'https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=500', isVegetarian: true, isVegan: true, isGlutenFree: true, rating: 4.2 },
      { category: categories[5]._id, name: 'Espresso Martini', description: 'Vodka, coffee liqueur, and fresh espresso', price: 12.99, image: 'https://images.unsplash.com/photo-1545438102-799c3991ffef?w=500', isVegetarian: true, isVegan: true, isGlutenFree: true, rating: 4.6 }
    ]);

    // Create hero slides
    await HeroSlide.insertMany([
      { title: 'Experience Fine Dining', subtitle: 'Welcome to Savoria', description: 'Indulge in exquisite culinary creations crafted with passion and the finest ingredients', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920', ctaPrimary: 'Reserve a Table', ctaSecondary: 'View Menu', displayOrder: 1 },
      { title: 'Taste the Excellence', subtitle: 'Crafted with Love', description: 'Every dish tells a story of tradition, innovation, and culinary mastery', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920', ctaPrimary: 'Explore Menu', ctaSecondary: 'Our Story', displayOrder: 2 },
      { title: 'Unforgettable Moments', subtitle: 'Create Memories', description: 'Perfect ambiance for celebrations, romantic dinners, and special occasions', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920', ctaPrimary: 'Book Now', ctaSecondary: 'Learn More', displayOrder: 3 }
    ]);

    // Create features
    await Feature.insertMany([
      { icon: 'ChefHat', title: 'Master Chefs', description: 'Award-winning chefs crafting culinary masterpieces', displayOrder: 1 },
      { icon: 'Utensils', title: 'Fine Dining', description: 'Elegant atmosphere for memorable dining experiences', displayOrder: 2 },
      { icon: 'Clock', title: 'Fast Service', description: 'Quick and attentive service without compromising quality', displayOrder: 3 },
      { icon: 'Leaf', title: 'Fresh Ingredients', description: 'Locally sourced, organic ingredients for every dish', displayOrder: 4 }
    ]);

    // Create services
    await Service.insertMany([
      { icon: 'UtensilsCrossed', title: 'Fine Dining Experience', description: 'Immerse yourself in an unforgettable culinary journey with our signature tasting menu', features: ['7-course tasting menu', 'Wine pairing available', 'Private dining rooms', 'Personalized service'], image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600', priceRange: '$$$', displayOrder: 1 },
      { icon: 'Users', title: 'Private Events', description: 'Host your special occasions in our elegant private dining spaces', features: ['Birthday celebrations', 'Anniversary dinners', 'Corporate events', 'Custom menus'], image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600', priceRange: '$$-$$$', displayOrder: 2 },
      { icon: 'Truck', title: 'Catering Services', description: 'Bring the Savoria experience to your location', features: ['Full-service catering', 'Drop-off options', 'On-site chefs', 'Equipment rental'], image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600', priceRange: '$$-$$$', displayOrder: 3 },
      { icon: 'Wine', title: 'Wine Tasting', description: 'Explore our curated wine collection with expert guidance', features: ['Monthly events', 'Food pairings', 'Private tastings', 'Wine club'], image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600', priceRange: '$$', displayOrder: 4 }
    ]);

    // Create offers
    await Offer.insertMany([
      { title: 'Grand Opening Special', description: 'Celebrate with us! Get 25% off your entire bill', code: 'GRAND25', discountType: 'percentage', discountValue: 25, minOrderAmount: 50, startDate: new Date(), endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), isFeatured: true, image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600' },
      { title: 'Happy Hour', description: 'Half price on selected appetizers and drinks', code: 'HAPPY50', discountType: 'percentage', discountValue: 50, startDate: new Date(), endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600' },
      { title: 'Family Feast', description: 'Feed the whole family with our special bundle', code: 'FAMILY20', discountType: 'percentage', discountValue: 20, minOrderAmount: 100, startDate: new Date(), endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=600' }
    ]);

    // Create reviews
    await Review.insertMany([
      { customerName: 'Sarah Johnson', customerImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100', rating: 5, comment: 'Absolutely amazing experience! The food was divine and the service impeccable.', isApproved: true, isFeatured: true },
      { customerName: 'Michael Chen', customerImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100', rating: 5, comment: 'Best Italian restaurant in the city. The carbonara is to die for!', isApproved: true, isFeatured: true },
      { customerName: 'Emily Davis', customerImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', rating: 4, comment: 'Lovely ambiance and great wine selection. Will definitely come back!', isApproved: true, isFeatured: true }
    ]);

    // Create stats
    await Stat.insertMany([
      { icon: 'Award', value: '25+', label: 'Years of Excellence', page: 'home', displayOrder: 1 },
      { icon: 'Users', value: '50K+', label: 'Happy Customers', page: 'home', displayOrder: 2 },
      { icon: 'ChefHat', value: '15', label: 'Expert Chefs', page: 'home', displayOrder: 3 },
      { icon: 'Star', value: '4.9', label: 'Average Rating', page: 'home', displayOrder: 4 }
    ]);

    // Create team members
    await TeamMember.insertMany([
      { name: 'Marco Rossi', role: 'Executive Chef', image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400', bio: 'With 20 years of culinary expertise, Chef Marco brings Italian excellence to every dish.', displayOrder: 1 },
      { name: 'Sophie Laurent', role: 'Pastry Chef', image: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400', bio: 'Sophie creates stunning desserts that are as beautiful as they are delicious.', displayOrder: 2 },
      { name: 'James Chen', role: 'Sous Chef', image: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400', bio: 'James combines Asian flavors with Western techniques for unique creations.', displayOrder: 3 },
      { name: 'Emily Watson', role: 'Restaurant Manager', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', bio: 'Emily ensures every guest has an exceptional dining experience.', displayOrder: 4 }
    ]);

    // Create site settings
    await SiteSetting.insertMany([
      { key: 'restaurant_name', value: 'Savoria', type: 'text' },
      { key: 'tagline', value: 'Fine Dining Experience', type: 'text' },
      { key: 'address', value: '123 Gourmet Street, Food City, FC 12345', type: 'text' },
      { key: 'phone', value: '+1 (234) 567-890', type: 'text' },
      { key: 'email', value: 'hello@savoria.com', type: 'text' },
      { key: 'opening_hours', value: 'Mon-Fri: 10AM-11PM, Sat-Sun: 9AM-12AM', type: 'text' }
    ]);

    console.log('✅ Default data seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding data:', error.message);
  }
};

module.exports = { connectDB, seedDefaultData };
