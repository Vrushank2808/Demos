const express = require('express');
const router = express.Router();
const { Contact } = require('../models');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { sendEmail } = require('../config/email');

// Submit contact message
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      phone,
      subject,
      message
    });

    // Send auto-reply
    try {
      await sendEmail({
        to: email,
        subject: 'Thank you for contacting Savoria Restaurant',
        html: `
          <h1>Thank You for Reaching Out!</h1>
          <p>Dear ${name},</p>
          <p>We have received your message and will get back to you within 24-48 hours.</p>
          <p>Your message:</p>
          <blockquote style="background: #f5f5f5; padding: 15px; border-left: 4px solid #e67e22;">
            ${message}
          </blockquote>
          <p>Best regards,<br>Savoria Restaurant Team</p>
        `
      });
    } catch (emailError) {
      console.error('Failed to send auto-reply:', emailError);
    }

    res.status(201).json({
      message: 'Message sent successfully',
      data: contact
    });
  } catch (error) {
    console.error('Submit contact error:', error);
    res.status(500).json({ error: 'Failed to submit message' });
  }
});

// Admin: Get all messages
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};

    const messages = await Contact.find(filter).sort('-createdAt');
    res.json({ data: messages });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Admin: Get single message
router.get('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const message = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: 'read' },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    res.json({ data: message });
  } catch (error) {
    console.error('Get message error:', error);
    res.status(500).json({ error: 'Failed to fetch message' });
  }
});

// Admin: Reply to message
router.post('/:id/reply', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { replyMessage } = req.body;

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: 'replied', repliedAt: new Date() },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({ error: 'Message not found' });
    }

    // Send reply email
    await sendEmail({
      to: contact.email,
      subject: `Re: ${contact.subject || 'Your inquiry'} - Savoria Restaurant`,
      html: `
        <p>Dear ${contact.name},</p>
        <p>${replyMessage}</p>
        <hr>
        <p><small>Original message:</small></p>
        <blockquote style="background: #f5f5f5; padding: 10px; border-left: 3px solid #ccc;">
          ${contact.message}
        </blockquote>
        <p>Best regards,<br>Savoria Restaurant</p>
      `
    });

    res.json({ message: 'Reply sent successfully' });
  } catch (error) {
    console.error('Reply error:', error);
    res.status(500).json({ error: 'Failed to send reply' });
  }
});

// Admin: Delete message
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Message deleted' });
  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

module.exports = router;
