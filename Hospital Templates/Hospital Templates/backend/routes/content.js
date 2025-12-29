const express = require('express');
const router = express.Router();
const { HeroSlide, Feature, Service, Gallery, TeamMember, Stat, SiteSetting, FAQ, Review } = require('../models');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Public routes

// Get hero slides
router.get('/hero', async (req, res) => {
    try {
        const slides = await HeroSlide.find({ isActive: true })
            .sort('displayOrder');
        res.json({ data: slides });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch hero slides' });
    }
});

// Get features
router.get('/features', async (req, res) => {
    try {
        const features = await Feature.find({ isActive: true })
            .sort('displayOrder');
        res.json({ data: features });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch features' });
    }
});

// Get services
router.get('/services', async (req, res) => {
    try {
        const services = await Service.find({ isActive: true })
            .sort('displayOrder');
        res.json({ data: services });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch services' });
    }
});

// Get gallery
router.get('/gallery', async (req, res) => {
    try {
        const { category } = req.query;
        const filter = { isActive: true };
        if (category) filter.category = category;

        const gallery = await Gallery.find(filter)
            .sort('displayOrder');
        res.json({ data: gallery });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch gallery' });
    }
});

// Get team members
router.get('/team', async (req, res) => {
    try {
        const team = await TeamMember.find({ isActive: true })
            .sort('displayOrder');
        res.json({ data: team });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch team' });
    }
});

// Get stats
router.get('/stats/:page?', async (req, res) => {
    try {
        const filter = { isActive: true };
        if (req.params.page) filter.page = req.params.page;

        const stats = await Stat.find(filter)
            .sort('displayOrder');
        res.json({ data: stats });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

// Get site settings
router.get('/settings', async (req, res) => {
    try {
        const settings = await SiteSetting.find();
        const settingsObj = {};
        settings.forEach(s => {
            settingsObj[s.key] = s.value;
        });
        res.json({ data: settingsObj });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch settings' });
    }
});

// Get FAQs
router.get('/faqs', async (req, res) => {
    try {
        const { category } = req.query;
        const filter = { isActive: true };
        if (category) filter.category = category;

        const faqs = await FAQ.find(filter)
            .sort('displayOrder');
        res.json({ data: faqs });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch FAQs' });
    }
});

// Get reviews
router.get('/reviews', async (req, res) => {
    try {
        const { featured } = req.query;
        const filter = { isApproved: true };
        if (featured === 'true') filter.isFeatured = true;

        const reviews = await Review.find(filter)
            .sort('-createdAt')
            .limit(featured === 'true' ? 6 : 20);
        res.json({ data: reviews });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch reviews' });
    }
});

// Admin routes

// Update hero slides
router.post('/hero', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const slide = await HeroSlide.create(req.body);
        res.status(201).json({ message: 'Hero slide created', data: slide });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create hero slide' });
    }
});

router.put('/hero/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const slide = await HeroSlide.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ message: 'Hero slide updated', data: slide });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update hero slide' });
    }
});

router.delete('/hero/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        await HeroSlide.findByIdAndDelete(req.params.id);
        res.json({ message: 'Hero slide deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete hero slide' });
    }
});

// Update features
router.post('/features', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const feature = await Feature.create(req.body);
        res.status(201).json({ message: 'Feature created', data: feature });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create feature' });
    }
});

router.put('/features/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const feature = await Feature.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ message: 'Feature updated', data: feature });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update feature' });
    }
});

router.delete('/features/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        await Feature.findByIdAndDelete(req.params.id);
        res.json({ message: 'Feature deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete feature' });
    }
});

// Update services
router.post('/services', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const service = await Service.create(req.body);
        res.status(201).json({ message: 'Service created', data: service });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create service' });
    }
});

router.put('/services/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ message: 'Service updated', data: service });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update service' });
    }
});

router.delete('/services/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        await Service.findByIdAndDelete(req.params.id);
        res.json({ message: 'Service deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete service' });
    }
});

// Update site settings
router.put('/settings', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const updates = req.body;
        for (const [key, value] of Object.entries(updates)) {
            await SiteSetting.findOneAndUpdate(
                { key },
                { key, value },
                { upsert: true }
            );
        }
        res.json({ message: 'Settings updated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update settings' });
    }
});

// Manage reviews
router.put('/reviews/:id/approve', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const review = await Review.findByIdAndUpdate(
            req.params.id,
            { isApproved: true },
            { new: true }
        );
        res.json({ message: 'Review approved', data: review });
    } catch (error) {
        res.status(500).json({ error: 'Failed to approve review' });
    }
});

router.put('/reviews/:id/feature', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { isFeatured } = req.body;
        const review = await Review.findByIdAndUpdate(
            req.params.id,
            { isFeatured },
            { new: true }
        );
        res.json({ message: 'Review updated', data: review });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update review' });
    }
});

router.delete('/reviews/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        await Review.findByIdAndDelete(req.params.id);
        res.json({ message: 'Review deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete review' });
    }
});

module.exports = router;
