const express = require('express');
const router = express.Router();
const { Order, MenuItem } = require('../models');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { sendEmail } = require('../config/email');

// Create order
router.post('/', async (req, res) => {
  try {
    const { customerName, customerEmail, customerPhone, items, orderType, deliveryAddress, specialInstructions, paymentMethod } = req.body;

    // Calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItemId);
      if (!menuItem) {
        return res.status(400).json({ error: `Menu item not found: ${item.menuItemId}` });
      }

      const itemTotal = menuItem.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        menuItem: menuItem._id,
        quantity: item.quantity,
        unitPrice: menuItem.price,
        specialInstructions: item.specialInstructions
      });
    }

    const tax = subtotal * 0.1; // 10% tax
    const deliveryFee = orderType === 'delivery' ? 5 : 0;
    const total = subtotal + tax + deliveryFee;

    const order = await Order.create({
      user: req.user?.userId,
      customerName,
      customerEmail,
      customerPhone,
      items: orderItems,
      subtotal,
      tax,
      deliveryFee,
      total,
      orderType,
      deliveryAddress,
      specialInstructions,
      paymentMethod
    });

    // Send confirmation email
    try {
      await sendEmail({
        to: customerEmail,
        subject: 'Order Confirmation - Savoria Restaurant',
        html: `
          <h1>Thank you for your order!</h1>
          <p>Dear ${customerName},</p>
          <p>Your order #${order._id} has been received.</p>
          <p><strong>Order Total:</strong> $${total.toFixed(2)}</p>
          <p>We'll notify you when your order is ready.</p>
          <p>Best regards,<br>Savoria Restaurant</p>
        `
      });
    } catch (emailError) {
      console.error('Failed to send order confirmation email:', emailError);
    }

    res.status(201).json({
      message: 'Order placed successfully',
      data: order
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get user's orders
router.get('/my-orders', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userId })
      .populate('items.menuItem', 'name image')
      .sort('-createdAt');
    res.json({ data: orders });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get single order
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.menuItem', 'name image price');
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ data: order });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Admin: Get all orders
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { status, orderType, startDate, endDate } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (orderType) filter.orderType = orderType;
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const orders = await Order.find(filter)
      .populate('items.menuItem', 'name')
      .sort('-createdAt');

    res.json({ data: orders });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Admin: Update order status
router.put('/:id/status', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Send status update email
    try {
      await sendEmail({
        to: order.customerEmail,
        subject: `Order Update - Savoria Restaurant`,
        html: `
          <h1>Order Status Update</h1>
          <p>Dear ${order.customerName},</p>
          <p>Your order #${order._id} status has been updated to: <strong>${status.toUpperCase()}</strong></p>
          <p>Thank you for choosing Savoria!</p>
        `
      });
    } catch (emailError) {
      console.error('Failed to send status update email:', emailError);
    }

    res.json({ message: 'Order status updated', data: order });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

module.exports = router;
