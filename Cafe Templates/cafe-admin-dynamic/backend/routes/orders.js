import express from 'express';
import Order from '../models/Order.js';
import MenuItem from '../models/MenuItem.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/orders
// @desc    Get all orders
// @access  Private
router.get('/', authenticate, async (req, res) => {
    try {
        const { status, limit = 50 } = req.query;

        const query = {};
        if (status && status !== 'all') {
            query.status = status;
        }

        const orders = await Order.find(query)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .populate('items.menuItem', 'name price');

        res.json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching orders'
        });
    }
});

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('items.menuItem', 'name price image');

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        res.json({
            success: true,
            data: order
        });
    } catch (error) {
        console.error('Get order error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching order'
        });
    }
});

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
router.post('/', authenticate, async (req, res) => {
    try {
        const { customerName, items, paymentMethod, notes } = req.body;

        if (!customerName || !items || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide customer name and at least one item'
            });
        }

        // Calculate total and validate items
        let total = 0;
        const orderItems = [];

        for (const item of items) {
            const menuItem = await MenuItem.findById(item.menuItemId);
            if (!menuItem) {
                return res.status(400).json({
                    success: false,
                    message: `Menu item not found: ${item.menuItemId}`
                });
            }

            const itemTotal = menuItem.price * item.quantity;
            total += itemTotal;

            orderItems.push({
                menuItem: menuItem._id,
                name: menuItem.name,
                quantity: item.quantity,
                price: menuItem.price
            });
        }

        const order = await Order.create({
            customerName,
            items: orderItems,
            total,
            paymentMethod: paymentMethod || 'card',
            notes: notes || ''
        });

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            data: order
        });
    } catch (error) {
        console.error('Create order error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating order'
        });
    }
});

// @route   POST /api/orders/simulate
// @desc    Simulate an incoming order (for demo purposes)
// @access  Private
router.post('/simulate', authenticate, async (req, res) => {
    try {
        // Get random menu items
        const menuItems = await MenuItem.find({ available: true });

        if (menuItems.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No available menu items to create order'
            });
        }

        // Random customer names for simulation
        const customerNames = [
            'John Smith', 'Emily Johnson', 'Michael Brown', 'Sarah Davis',
            'David Wilson', 'Jennifer Lee', 'Robert Taylor', 'Lisa Anderson',
            'James Martinez', 'Maria Garcia', 'William Thomas', 'Patricia White'
        ];

        // Select 1-4 random items
        const numItems = Math.floor(Math.random() * 4) + 1;
        const selectedItems = [];
        const usedIndices = new Set();

        for (let i = 0; i < numItems && i < menuItems.length; i++) {
            let randomIndex;
            do {
                randomIndex = Math.floor(Math.random() * menuItems.length);
            } while (usedIndices.has(randomIndex));

            usedIndices.add(randomIndex);
            const item = menuItems[randomIndex];
            const quantity = Math.floor(Math.random() * 3) + 1;

            selectedItems.push({
                menuItem: item._id,
                name: item.name,
                quantity,
                price: item.price
            });
        }

        // Calculate total
        const total = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        // Create order
        const order = await Order.create({
            customerName: customerNames[Math.floor(Math.random() * customerNames.length)],
            items: selectedItems,
            total,
            paymentMethod: ['cash', 'card', 'mobile'][Math.floor(Math.random() * 3)],
            status: 'pending'
        });

        res.status(201).json({
            success: true,
            message: '🎉 New order received!',
            data: order
        });
    } catch (error) {
        console.error('Simulate order error:', error);
        res.status(500).json({
            success: false,
            message: 'Error simulating order'
        });
    }
});

// @route   PATCH /api/orders/:id/status
// @desc    Update order status
// @access  Private
router.patch('/:id/status', authenticate, async (req, res) => {
    try {
        const { status } = req.body;

        const validStatuses = ['pending', 'preparing', 'ready', 'completed', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status'
            });
        }

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        order.status = status;
        await order.save();

        res.json({
            success: true,
            message: `Order status updated to ${status}`,
            data: order
        });
    } catch (error) {
        console.error('Update order status error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating order status'
        });
    }
});

// @route   DELETE /api/orders/:id
// @desc    Delete order
// @access  Private
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        await Order.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: 'Order deleted successfully'
        });
    } catch (error) {
        console.error('Delete order error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting order'
        });
    }
});

export default router;
