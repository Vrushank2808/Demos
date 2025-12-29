const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Connect to MongoDB
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/medicare_hospital');
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        console.error('❌ MongoDB connection failed:', error.message);
        throw error;
    }
};

// Seed default data
const seedDefaultData = async () => {
    const { User, Department, Doctor, HeroSlide, Feature, Service, Review, Stat, TeamMember, SiteSetting } = require('../models');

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
            email: 'admin@medicare.com',
            password: hashedPassword,
            role: 'admin'
        });

        // Create departments
        const departments = await Department.insertMany([
            { name: 'Cardiology', description: 'Heart and cardiovascular system care', icon: 'Heart', displayOrder: 1 },
            { name: 'Neurology', description: 'Brain and nervous system specialists', icon: 'Brain', displayOrder: 2 },
            { name: 'Orthopedics', description: 'Bone, joint, and muscle treatment', icon: 'Bone', displayOrder: 3 },
            { name: 'Pediatrics', description: 'Healthcare for infants, children and adolescents', icon: 'Baby', displayOrder: 4 },
            { name: 'Dermatology', description: 'Skin, hair, and nail care', icon: 'Sparkles', displayOrder: 5 },
            { name: 'Emergency', description: '24/7 emergency medical services', icon: 'Siren', displayOrder: 6 }
        ]);

        // Create doctors
        await Doctor.insertMany([
            { department: departments[0]._id, name: 'Dr. Sarah Johnson', title: 'Chief Cardiologist', specialization: 'Interventional Cardiology', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400', education: 'MD - Harvard Medical School', experience: 15, rating: 4.9, reviewCount: 245, isFeatured: true, isAvailable: true },
            { department: departments[0]._id, name: 'Dr. Michael Chen', title: 'Cardiac Surgeon', specialization: 'Heart Surgery', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400', education: 'MD - Johns Hopkins', experience: 18, rating: 4.8, reviewCount: 198, isFeatured: true, isAvailable: true },
            { department: departments[1]._id, name: 'Dr. Emily Davis', title: 'Senior Neurologist', specialization: 'Neurodegenerative Diseases', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400', education: 'MD - Stanford University', experience: 12, rating: 4.9, reviewCount: 178, isFeatured: true, isAvailable: true },
            { department: departments[1]._id, name: 'Dr. Robert Wilson', title: 'Neurosurgeon', specialization: 'Brain Surgery', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400', education: 'MD - Yale Medical School', experience: 20, rating: 4.9, reviewCount: 312, isFeatured: true, isAvailable: true },
            { department: departments[2]._id, name: 'Dr. Amanda Rodriguez', title: 'Orthopedic Surgeon', specialization: 'Joint Replacement', image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400', education: 'MD - Columbia University', experience: 14, rating: 4.7, reviewCount: 156, isFeatured: true, isAvailable: true },
            { department: departments[3]._id, name: 'Dr. James Thompson', title: 'Pediatric Specialist', specialization: 'Child Development', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400', education: 'MD - UCLA Medical', experience: 10, rating: 4.8, reviewCount: 189, isFeatured: true, isAvailable: true },
            { department: departments[4]._id, name: 'Dr. Lisa Martinez', title: 'Dermatologist', specialization: 'Clinical Dermatology', image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=400', education: 'MD - Northwestern', experience: 8, rating: 4.6, reviewCount: 134, isFeatured: false, isAvailable: true },
            { department: departments[5]._id, name: 'Dr. David Kim', title: 'Emergency Medicine', specialization: 'Critical Care', image: 'https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?w=400', education: 'MD - Duke University', experience: 16, rating: 4.9, reviewCount: 267, isFeatured: true, isAvailable: true }
        ]);

        // Create hero slides
        await HeroSlide.insertMany([
            { title: 'World-Class Healthcare', subtitle: 'Welcome to Medicare', description: 'Providing compassionate, quality healthcare with cutting-edge technology and expert medical professionals', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920', ctaPrimary: 'Book Appointment', ctaSecondary: 'Our Services', displayOrder: 1 },
            { title: 'Your Health, Our Priority', subtitle: 'Expert Care', description: 'Experience personalized treatment plans from our team of renowned specialists', image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=1920', ctaPrimary: 'Find a Doctor', ctaSecondary: 'Learn More', displayOrder: 2 },
            { title: '24/7 Emergency Care', subtitle: 'Always Here For You', description: 'Round-the-clock emergency services with state-of-the-art facilities', image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=1920', ctaPrimary: 'Emergency Services', ctaSecondary: 'Contact Us', displayOrder: 3 }
        ]);

        // Create features
        await Feature.insertMany([
            { icon: 'Stethoscope', title: 'Expert Doctors', description: 'Board-certified physicians with years of experience', displayOrder: 1 },
            { icon: 'Building2', title: 'Modern Facilities', description: 'State-of-the-art medical equipment and technology', displayOrder: 2 },
            { icon: 'Clock', title: '24/7 Support', description: 'Round-the-clock medical assistance and emergency care', displayOrder: 3 },
            { icon: 'HeartPulse', title: 'Quality Care', description: 'Patient-centered approach with compassionate care', displayOrder: 4 }
        ]);

        // Create services
        await Service.insertMany([
            { icon: 'Heart', title: 'Cardiac Care', description: 'Comprehensive heart health services including diagnostics, treatment, and rehabilitation', features: ['ECG & Echo Testing', 'Angioplasty', 'Heart Surgery', 'Cardiac Rehabilitation'], image: 'https://images.unsplash.com/photo-1628348070889-cb656235b4eb?w=600', displayOrder: 1 },
            { icon: 'Brain', title: 'Neurology', description: 'Advanced neurological care for brain and nervous system disorders', features: ['Brain Mapping', 'Stroke Treatment', 'Epilepsy Management', 'Spine Care'], image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600', displayOrder: 2 },
            { icon: 'Baby', title: 'Maternity Care', description: 'Complete prenatal, delivery, and postnatal care for mothers and newborns', features: ['Prenatal Care', 'Labor & Delivery', 'NICU', 'Lactation Support'], image: 'https://images.unsplash.com/photo-1493894473891-10fc1e5dbd22?w=600', displayOrder: 3 },
            { icon: 'Microscope', title: 'Diagnostics', description: 'Advanced diagnostic services with quick and accurate results', features: ['Lab Testing', 'MRI & CT Scans', 'X-Ray Services', 'Ultrasound'], image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600', displayOrder: 4 }
        ]);

        // Create reviews
        await Review.insertMany([
            { customerName: 'Jennifer Adams', customerImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100', rating: 5, comment: 'The doctors and staff at Medicare are exceptional. They saved my life with their quick response and expert care.', isApproved: true, isFeatured: true },
            { customerName: 'Robert Martinez', customerImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100', rating: 5, comment: 'Best hospital experience ever. The facilities are modern and the staff is incredibly caring.', isApproved: true, isFeatured: true },
            { customerName: 'Sarah Thompson', customerImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', rating: 5, comment: 'Dr. Johnson performed my heart surgery. Her expertise and bedside manner are outstanding.', isApproved: true, isFeatured: true }
        ]);

        // Create stats
        await Stat.insertMany([
            { icon: 'Users', value: '50K+', label: 'Patients Treated', page: 'home', displayOrder: 1 },
            { icon: 'Stethoscope', value: '100+', label: 'Expert Doctors', page: 'home', displayOrder: 2 },
            { icon: 'Building2', value: '30+', label: 'Departments', page: 'home', displayOrder: 3 },
            { icon: 'Award', value: '25+', label: 'Years Experience', page: 'home', displayOrder: 4 }
        ]);

        // Create team members
        await TeamMember.insertMany([
            { name: 'Dr. John Mitchell', role: 'Medical Director', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400', bio: 'Dr. Mitchell leads our medical team with over 30 years of experience in healthcare management.', displayOrder: 1 },
            { name: 'Dr. Sarah Johnson', role: 'Chief of Cardiology', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400', bio: 'A pioneer in interventional cardiology with groundbreaking research in heart disease treatment.', displayOrder: 2 },
            { name: 'Dr. Emily Davis', role: 'Head of Neurology', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400', bio: 'Specializing in neurodegenerative diseases with a focus on innovative treatment approaches.', displayOrder: 3 },
            { name: 'Maria Garcia', role: 'Chief Nursing Officer', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400', bio: 'Maria ensures the highest standards of patient care across all hospital departments.', displayOrder: 4 }
        ]);

        // Create site settings
        await SiteSetting.insertMany([
            { key: 'hospital_name', value: 'Medicare Hospital', type: 'text' },
            { key: 'tagline', value: 'World-Class Healthcare', type: 'text' },
            { key: 'address', value: '123 Healthcare Avenue, Medical City, MC 12345', type: 'text' },
            { key: 'phone', value: '+1 (234) 567-8900', type: 'text' },
            { key: 'emergency_phone', value: '+1 (234) 567-8911', type: 'text' },
            { key: 'email', value: 'info@medicare.com', type: 'text' },
            { key: 'opening_hours', value: 'Open 24/7 for Emergency | OPD: 8AM-8PM', type: 'text' }
        ]);

        console.log('✅ Default data seeded successfully');
    } catch (error) {
        console.error('❌ Error seeding data:', error.message);
    }
};

module.exports = { connectDB, seedDefaultData };
