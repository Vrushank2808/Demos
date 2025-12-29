import express from 'express';
import Order from '../models/Order.js';
import MenuItem from '../models/MenuItem.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/dashboard/stats
// @desc    Get dashboard statistics
// @access  Private
router.get('/stats', authenticate, async (req, res) => {
    try {
        // Get today's date range
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // Get counts
        const totalMenuItems = await MenuItem.countDocuments();
        const availableMenuItems = await MenuItem.countDocuments({ available: true });

        const totalOrders = await Order.countDocuments();
        const todayOrders = await Order.countDocuments({
            createdAt: { $gte: today, $lt: tomorrow }
        });

        const pendingOrders = await Order.countDocuments({ status: 'pending' });
        const preparingOrders = await Order.countDocuments({ status: 'preparing' });

        // Calculate revenue
        const allOrders = await Order.find({ status: { $ne: 'cancelled' } });
        const totalRevenue = allOrders.reduce((sum, order) => sum + order.total, 0);

        const todayOrdersData = await Order.find({
            createdAt: { $gte: today, $lt: tomorrow },
            status: { $ne: 'cancelled' }
        });
        const todayRevenue = todayOrdersData.reduce((sum, order) => sum + order.total, 0);

        // Get recent orders
        const recentOrders = await Order.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .select('orderNumber customerName total status createdAt');

        // Get popular items (based on order frequency)
        const popularItems = await Order.aggregate([
            { $unwind: '$items' },
            { $group: { _id: '$items.name', count: { $sum: '$items.quantity' } } },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        res.json({
            success: true,
            data: {
                menu: {
                    total: totalMenuItems,
                    available: availableMenuItems,
                    unavailable: totalMenuItems - availableMenuItems
                },
                orders: {
                    total: totalOrders,
                    today: todayOrders,
                    pending: pendingOrders,
                    preparing: preparingOrders
                },
                revenue: {
                    total: totalRevenue.toFixed(2),
                    today: todayRevenue.toFixed(2)
                },
                recentOrders,
                popularItems
            }
        });
    } catch (error) {
        console.error('Dashboard stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching dashboard statistics'
        });
    }
});

export default router;
