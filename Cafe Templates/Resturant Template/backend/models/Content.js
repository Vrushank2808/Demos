const mongoose = require('mongoose');

// Hero Slides
const heroSlideSchema = new mongoose.Schema({
    title: String,
    subtitle: String,
    description: String,
    image: String,
    ctaPrimary: String,
    ctaSecondary: String,
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Features
const featureSchema = new mongoose.Schema({
    icon: String,
    title: String,
    description: String,
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Services
const serviceSchema = new mongoose.Schema({
    icon: String,
    title: String,
    description: String,
    features: [String],
    image: String,
    priceRange: String,
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Gallery
const gallerySchema = new mongoose.Schema({
    title: String,
    image: String,
    category: String,
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Team Members
const teamMemberSchema = new mongoose.Schema({
    name: String,
    role: String,
    image: String,
    bio: String,
    socialLinks: {
        facebook: String,
        twitter: String,
        instagram: String,
        linkedin: String
    },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Stats
const statSchema = new mongoose.Schema({
    icon: String,
    value: String,
    label: String,
    page: { type: String, default: 'home' },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Site Settings
const siteSettingSchema = new mongoose.Schema({
    key: { type: String, unique: true, required: true },
    value: String,
    type: { type: String, default: 'text' }
}, { timestamps: true });

const HeroSlide = mongoose.model('HeroSlide', heroSlideSchema);
const Feature = mongoose.model('Feature', featureSchema);
const Service = mongoose.model('Service', serviceSchema);
const Gallery = mongoose.model('Gallery', gallerySchema);
const TeamMember = mongoose.model('TeamMember', teamMemberSchema);
const Stat = mongoose.model('Stat', statSchema);
const SiteSetting = mongoose.model('SiteSetting', siteSettingSchema);

module.exports = {
    HeroSlide,
    Feature,
    Service,
    Gallery,
    TeamMember,
    Stat,
    SiteSetting
};
