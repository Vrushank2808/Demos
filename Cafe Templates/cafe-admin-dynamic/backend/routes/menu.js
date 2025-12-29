import express from 'express';
import MenuItem from '../models/MenuItem.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/menu
// @desc    Get all menu items
// @access  Private
router.get('/', authenticate, async (req, res) => {
    try {
        const { category, available, search } = req.query;

        // Build query
        const query = {};

        if (category && category !== 'All') {
            query.category = category;
        }

        if (available !== undefined) {
            query.available = available === 'true';
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        const items = await MenuItem.find(query).sort({ createdAt: -1 });

        res.json({
            success: true,
            count: items.length,
            data: items
        });
    } catch (error) {
        console.error('Get menu items error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching menu items'
        });
    }
});

// @route   GET /api/menu/:id
// @desc    Get single menu item
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
    try {
        const item = await MenuItem.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: 'Menu item not found'
            });
        }

        res.json({
            success: true,
            data: item
        });
    } catch (error) {
        console.error('Get menu item error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching menu item'
        });
    }
});

// @route   POST /api/menu
// @desc    Create new menu item
// @access  Private
router.post('/', authenticate, async (req, res) => {
    try {
        const { name, category, price, description, image, available } = req.body;

        // Validate required fields
        if (!name || !category || !price || !description) {
            return res.status(400).json({
                success: false,
                message: 'Please provide name, category, price, and description'
            });
        }

        const newItem = await MenuItem.create({
            name,
            category,
            price,
            description,
            image: image || undefined,
            available: available !== undefined ? available : true
        });

        res.status(201).json({
            success: true,
            message: 'Menu item created successfully',
            data: newItem
        });
    } catch (error) {
        console.error('Create menu item error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating menu item'
        });
    }
});

// @route   PUT /api/menu/:id
// @desc    Update menu item
// @access  Private
router.put('/:id', authenticate, async (req, res) => {
    try {
        const { name, category, price, description, image, available } = req.body;

        const item = await MenuItem.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: 'Menu item not found'
            });
        }

        // Update fields
        if (name) item.name = name;
        if (category) item.category = category;
        if (price !== undefined) item.price = price;
        if (description) item.description = description;
        if (image) item.image = image;
        if (available !== undefined) item.available = available;

        await item.save();

        res.json({
            success: true,
            message: 'Menu item updated successfully',
            data: item
        });
    } catch (error) {
        console.error('Update menu item error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating menu item'
        });
    }
});

// @route   DELETE /api/menu/:id
// @desc    Delete menu item
// @access  Private
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const item = await MenuItem.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: 'Menu item not found'
            });
        }

        await MenuItem.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: 'Menu item deleted successfully'
        });
    } catch (error) {
        console.error('Delete menu item error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting menu item'
        });
    }
});

// @route   PATCH /api/menu/:id/toggle-availability
// @desc    Toggle menu item availability
// @access  Private
router.patch('/:id/toggle-availability', authenticate, async (req, res) => {
    try {
        const item = await MenuItem.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: 'Menu item not found'
            });
        }

        item.available = !item.available;
        await item.save();

        res.json({
            success: true,
            message: `Item is now ${item.available ? 'available' : 'unavailable'}`,
            data: item
        });
    } catch (error) {
        console.error('Toggle availability error:', error);
        res.status(500).json({
            success: false,
            message: 'Error toggling availability'
        });
    }
});

export default router;
