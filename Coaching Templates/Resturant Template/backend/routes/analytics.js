const express = require('express');
const router = express.Router();
const { Order, Reservation, User, MenuItem, Contact } = require('../models');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Dashboard stats
router.get('/dashboard', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get counts
    const [
      totalOrders,
      todayOrders,
      totalRevenue,
      todayRevenue,
      totalCustomers,
      totalReservations,
      pendingReservations,
      newMessages
    ] = await Promise.all([
      Order.countDocuments(),
      Order.countDocuments({ createdAt: { $gte: today, $lt: tomorrow } }),
      Order.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }]),
      Order.aggregate([
        { $match: { createdAt: { $gte: today, $lt: tomorrow } } },
        { $group: { _id: null, total: { $sum: '$total' } } }
      ]),
      User.countDocuments({ role: 'customer' }),
      Reservation.countDocuments(),
      Reservation.countDocuments({ status: 'pending' }),
      Contact.countDocuments({ status: 'new' })
    ]);

    res.json({
      data: {
        totalOrders,
        todayOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        todayRevenue: todayRevenue[0]?.total || 0,
        totalCustomers,
        totalReservations,
        pendingReservations,
        newMessages
      }
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

// Revenue by period
router.get('/revenue', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { period = '7days' } = req.query;

    let startDate = new Date();
    if (period === '7days') startDate.setDate(startDate.getDate() - 7);
    else if (period === '30days') startDate.setDate(startDate.getDate() - 30);
    else if (period === '90days') startDate.setDate(startDate.getDate() - 90);

    const revenue = await Order.aggregate([
      { $match: { createdAt: { $gte: startDate }, status: { $ne: 'cancelled' } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          revenue: { $sum: '$total' },
          orders: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({ data: revenue });
  } catch (error) {
    console.error('Revenue analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch revenue data' });
  }
});

// Popular items
router.get('/popular-items', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const popularItems = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.menuItem',
          totalOrdered: { $sum: '$items.quantity' },
          revenue: { $sum: { $multiply: ['$items.quantity', '$items.unitPrice'] } }
        }
      },
      { $sort: { totalOrdered: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'menuitems',
          localField: '_id',
          foreignField: '_id',
          as: 'item'
        }
      },
      { $unwind: '$item' },
      {
        $project: {
          name: '$item.name',
          image: '$item.image',
          totalOrdered: 1,
          revenue: 1
        }
      }
    ]);

    res.json({ data: popularItems });
  } catch (error) {
    console.error('Popular items error:', error);
    res.status(500).json({ error: 'Failed to fetch popular items' });
  }
});

// Order status distribution
router.get('/order-status', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const statusDistribution = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.json({ data: statusDistribution });
  } catch (error) {
    console.error('Order status error:', error);
    res.status(500).json({ error: 'Failed to fetch order status data' });
  }
});

// Recent activity
router.get('/recent-activity', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [recentOrders, recentReservations] = await Promise.all([
      Order.find()
        .select('customerName total status createdAt')
        .sort('-createdAt')
        .limit(5),
      Reservation.find()
        .select('customerName reservationDate reservationTime status createdAt')
        .sort('-createdAt')
        .limit(5)
    ]);

    res.json({
      data: {
        recentOrders,
        recentReservations
      }
    });
  } catch (error) {
    console.error('Recent activity error:', error);
    res.status(500).json({ error: 'Failed to fetch recent activity' });
  }
});

module.exports = router;
