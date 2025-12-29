const express = require('express');
const router = express.Router();
const { Reservation } = require('../models');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { sendEmail } = require('../config/email');

// Create reservation
router.post('/', async (req, res) => {
  try {
    const { customer_name, email, phone, reservation_date, reservation_time, party_size, special_requests } = req.body;

    const reservation = await Reservation.create({
      user: req.user?.userId,
      customerName: customer_name,
      email,
      phone,
      reservationDate: new Date(reservation_date),
      reservationTime: reservation_time,
      partySize: party_size,
      specialRequests: special_requests
    });

    // Send confirmation email
    try {
      await sendEmail({
        to: email,
        subject: 'Reservation Request - Savoria Restaurant',
        html: `
          <h1>Reservation Request Received</h1>
          <p>Dear ${customer_name},</p>
          <p>We have received your reservation request:</p>
          <ul>
            <li><strong>Date:</strong> ${reservation_date}</li>
            <li><strong>Time:</strong> ${reservation_time}</li>
            <li><strong>Party Size:</strong> ${party_size} guests</li>
          </ul>
          <p>We will confirm your reservation shortly.</p>
          <p>Best regards,<br>Savoria Restaurant</p>
        `
      });
    } catch (emailError) {
      console.error('Failed to send reservation email:', emailError);
    }

    res.status(201).json({
      message: 'Reservation request submitted successfully',
      data: reservation
    });
  } catch (error) {
    console.error('Create reservation error:', error);
    res.status(500).json({ error: 'Failed to create reservation' });
  }
});

// Get user's reservations
router.get('/my-reservations', authenticateToken, async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.user.userId })
      .sort('-reservationDate');
    res.json({ data: reservations });
  } catch (error) {
    console.error('Get reservations error:', error);
    res.status(500).json({ error: 'Failed to fetch reservations' });
  }
});

// Admin: Get all reservations
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { status, date } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      filter.reservationDate = { $gte: startOfDay, $lte: endOfDay };
    }

    const reservations = await Reservation.find(filter).sort('-reservationDate');
    res.json({ data: reservations });
  } catch (error) {
    console.error('Get all reservations error:', error);
    res.status(500).json({ error: 'Failed to fetch reservations' });
  }
});

// Admin: Update reservation status
router.put('/:id/status', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { status, tableNumber } = req.body;

    const updateData = { status };
    if (tableNumber) updateData.tableNumber = tableNumber;

    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    // Send status update email
    try {
      const statusMessages = {
        confirmed: 'Your reservation has been confirmed!',
        cancelled: 'Your reservation has been cancelled.',
        completed: 'Thank you for dining with us!'
      };

      if (statusMessages[status]) {
        await sendEmail({
          to: reservation.email,
          subject: `Reservation ${status.charAt(0).toUpperCase() + status.slice(1)} - Savoria Restaurant`,
          html: `
            <h1>Reservation Update</h1>
            <p>Dear ${reservation.customerName},</p>
            <p>${statusMessages[status]}</p>
            ${status === 'confirmed' && tableNumber ? `<p>Your table number is: <strong>${tableNumber}</strong></p>` : ''}
            <p>Details:</p>
            <ul>
              <li><strong>Date:</strong> ${reservation.reservationDate.toLocaleDateString()}</li>
              <li><strong>Time:</strong> ${reservation.reservationTime}</li>
              <li><strong>Party Size:</strong> ${reservation.partySize} guests</li>
            </ul>
            <p>Best regards,<br>Savoria Restaurant</p>
          `
        });
      }
    } catch (emailError) {
      console.error('Failed to send reservation update email:', emailError);
    }

    res.json({ message: 'Reservation updated', data: reservation });
  } catch (error) {
    console.error('Update reservation error:', error);
    res.status(500).json({ error: 'Failed to update reservation' });
  }
});

// Admin: Delete reservation
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    await Reservation.findByIdAndDelete(req.params.id);
    res.json({ message: 'Reservation deleted' });
  } catch (error) {
    console.error('Delete reservation error:', error);
    res.status(500).json({ error: 'Failed to delete reservation' });
  }
});

module.exports = router;
