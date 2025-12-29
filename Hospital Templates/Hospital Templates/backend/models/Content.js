const mongoose = require('mongoose');

// Hero Slides
const heroSlideSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subtitle: { type: String },
    description: { type: String },
    image: { type: String, required: true },
    ctaPrimary: { type: String },
    ctaPrimaryLink: { type: String },
    ctaSecondary: { type: String },
    ctaSecondaryLink: { type: String },
    isActive: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 }
}, { timestamps: true });

// Features
const featureSchema = new mongoose.Schema({
    icon: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String },
    isActive: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 }
}, { timestamps: true });

// Services
const serviceSchema = new mongoose.Schema({
    icon: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String },
    features: [{ type: String }],
    image: { type: String },
    link: { type: String },
    isActive: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 }
}, { timestamps: true });

// Gallery
const gallerySchema = new mongoose.Schema({
    title: { type: String },
    description: { type: String },
    image: { type: String, required: true },
    category: { type: String },
    isActive: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 }
}, { timestamps: true });

// Team Members
const teamMemberSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    image: { type: String },
    bio: { type: String },
    email: { type: String },
    phone: { type: String },
    socialLinks: {
        linkedin: String,
        twitter: String,
        facebook: String
    },
    isActive: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 }
}, { timestamps: true });

// Stats
const statSchema = new mongoose.Schema({
    icon: { type: String },
    value: { type: String, required: true },
    suffix: { type: String },
    label: { type: String, required: true },
    page: { type: String, default: 'home' },
    isActive: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 }
}, { timestamps: true });

// Site Settings
const siteSettingSchema = new mongoose.Schema({
    key: { type: String, required: true, unique: true },
    value: { type: mongoose.Schema.Types.Mixed, required: true },
    type: { type: String, enum: ['text', 'number', 'boolean', 'json', 'image'], default: 'text' },
    description: { type: String }
}, { timestamps: true });

// FAQ
const faqSchema = new mongoose.Schema({
    question: { type: String, required: true },
    answer: { type: String, required: true },
    category: { type: String, default: 'general' },
    isActive: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 }
}, { timestamps: true });

// Insurance Partners
const insuranceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    logo: { type: String },
    description: { type: String },
    website: { type: String },
    isActive: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = {
    HeroSlide: mongoose.model('HeroSlide', heroSlideSchema),
    Feature: mongoose.model('Feature', featureSchema),
    Service: mongoose.model('Service', serviceSchema),
    Gallery: mongoose.model('Gallery', gallerySchema),
    TeamMember: mongoose.model('TeamMember', teamMemberSchema),
    Stat: mongoose.model('Stat', statSchema),
    SiteSetting: mongoose.model('SiteSetting', siteSettingSchema),
    FAQ: mongoose.model('FAQ', faqSchema),
    Insurance: mongoose.model('Insurance', insuranceSchema)
};
