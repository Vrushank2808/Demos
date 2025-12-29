const express = require('express');
const router = express.Router();
const { HeroSlide, Feature, Service, Offer, Review, Stat, TeamMember, Gallery, SiteSetting } = require('../models');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// ============ PUBLIC ROUTES ============

// Get hero slides
router.get('/hero', async (req, res) => {
  try {
    const slides = await HeroSlide.find({ isActive: true }).sort('displayOrder');
    res.json({ data: slides });
  } catch (error) {
    console.error('Get hero slides error:', error);
    res.status(500).json({ error: 'Failed to fetch hero slides' });
  }
});

// Get features
router.get('/features', async (req, res) => {
  try {
    const features = await Feature.find({ isActive: true }).sort('displayOrder');
    res.json({ data: features });
  } catch (error) {
    console.error('Get features error:', error);
    res.status(500).json({ error: 'Failed to fetch features' });
  }
});

// Get services
router.get('/services', async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).sort('displayOrder');
    res.json({ data: services });
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// Get offers
router.get('/offers', async (req, res) => {
  try {
    const now = new Date();
    const offers = await Offer.find({
      isActive: true,
      startDate: { $lte: now },
      endDate: { $gte: now }
    }).sort('-isFeatured -createdAt');
    res.json({ data: offers });
  } catch (error) {
    console.error('Get offers error:', error);
    res.status(500).json({ error: 'Failed to fetch offers' });
  }
});

// Get reviews/testimonials
router.get('/reviews', async (req, res) => {
  try {
    const { featured } = req.query;
    const filter = { isApproved: true };
    if (featured === 'true') filter.isFeatured = true;

    const reviews = await Review.find(filter).sort('-createdAt').limit(10);
    res.json({ data: reviews });
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Get stats
router.get('/stats', async (req, res) => {
  try {
    const { page = 'home' } = req.query;
    const stats = await Stat.find({ page, isActive: true }).sort('displayOrder');
    res.json({ data: stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Get team members
router.get('/team', async (req, res) => {
  try {
    const team = await TeamMember.find({ isActive: true }).sort('displayOrder');
    res.json({ data: team });
  } catch (error) {
    console.error('Get team error:', error);
    res.status(500).json({ error: 'Failed to fetch team members' });
  }
});

// Get gallery
router.get('/gallery', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = { isActive: true };
    if (category) filter.category = category;

    const gallery = await Gallery.find(filter).sort('displayOrder');
    res.json({ data: gallery });
  } catch (error) {
    console.error('Get gallery error:', error);
    res.status(500).json({ error: 'Failed to fetch gallery' });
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
    console.error('Get settings error:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

// ============ ADMIN ROUTES ============

// Admin: Update hero slides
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

// Admin: Update site settings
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

// Admin: Manage offers
router.post('/offers', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const offer = await Offer.create(req.body);
    res.status(201).json({ message: 'Offer created', data: offer });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create offer' });
  }
});

router.put('/offers/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const offer = await Offer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Offer updated', data: offer });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update offer' });
  }
});

router.delete('/offers/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    await Offer.findByIdAndDelete(req.params.id);
    res.json({ message: 'Offer deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete offer' });
  }
});

// Admin: Manage reviews
router.put('/reviews/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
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
