const express = require('express');
const router = express.Router();
const { Contact } = require('../models');
const { authenticateToken, requireAdmin, requireStaff } = require('../middleware/auth');
const { sendEmail, emailTemplates } = require('../config/email');

// Submit contact form (public)
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, subject, message, type } = req.body;

        const contact = await Contact.create({
            name,
            email,
            phone,
            subject,
            message,
            type: type || 'general'
        });

        // Send auto-response email
        try {
            const emailData = emailTemplates.contactResponse({ name });
            await sendEmail({
                to: email,
                subject: emailData.subject,
                html: emailData.html
            });
        } catch (emailError) {
            console.error('Failed to send contact response email:', emailError);
        }

        res.status(201).json({
            message: 'Thank you for contacting us. We will get back to you soon.',
            data: contact
        });
    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({ error: 'Failed to submit contact form' });
    }
});

// Admin/Staff: Get all contacts
router.get('/', authenticateToken, requireStaff, async (req, res) => {
    try {
        const { status, type, priority } = req.query;

        const filter = {};
        if (status) filter.status = status;
        if (type) filter.type = type;
        if (priority) filter.priority = priority;

        const contacts = await Contact.find(filter)
            .populate('assignedTo', 'firstName lastName')
            .sort('-createdAt');

        res.json({ data: contacts });
    } catch (error) {
        console.error('Get contacts error:', error);
        res.status(500).json({ error: 'Failed to fetch contacts' });
    }
});

// Get single contact
router.get('/:id', authenticateToken, requireStaff, async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id)
            .populate('assignedTo', 'firstName lastName email');

        if (!contact) {
            return res.status(404).json({ error: 'Contact not found' });
        }

        res.json({ data: contact });
    } catch (error) {
        console.error('Get contact error:', error);
        res.status(500).json({ error: 'Failed to fetch contact' });
    }
});

// Update contact status
router.put('/:id/status', authenticateToken, requireStaff, async (req, res) => {
    try {
        const { status, priority, assignedTo } = req.body;

        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            { status, priority, assignedTo },
            { new: true }
        );

        if (!contact) {
            return res.status(404).json({ error: 'Contact not found' });
        }

        res.json({ message: 'Contact updated', data: contact });
    } catch (error) {
        console.error('Update contact error:', error);
        res.status(500).json({ error: 'Failed to update contact' });
    }
});

// Respond to contact
router.put('/:id/respond', authenticateToken, requireStaff, async (req, res) => {
    try {
        const { response } = req.body;

        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ error: 'Contact not found' });
        }

        contact.response = response;
        contact.respondedAt = new Date();
        contact.status = 'resolved';
        await contact.save();

        // Send response email
        try {
            await sendEmail({
                to: contact.email,
                subject: `Re: ${contact.subject} - Medicare Hospital`,
                html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #0ea5e9;">Response from Medicare Hospital</h2>
            <p>Dear ${contact.name},</p>
            <p>Thank you for contacting us regarding "<strong>${contact.subject}</strong>".</p>
            <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
              ${response}
            </div>
            <p>If you have any further questions, please don't hesitate to contact us.</p>
            <p>Best regards,<br>Medicare Hospital Team</p>
          </div>
        `
            });
        } catch (emailError) {
            console.error('Failed to send response email:', emailError);
        }

        res.json({ message: 'Response sent', data: contact });
    } catch (error) {
        console.error('Respond to contact error:', error);
        res.status(500).json({ error: 'Failed to send response' });
    }
});

// Delete contact (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);

        if (!contact) {
            return res.status(404).json({ error: 'Contact not found' });
        }

        res.json({ message: 'Contact deleted' });
    } catch (error) {
        console.error('Delete contact error:', error);
        res.status(500).json({ error: 'Failed to delete contact' });
    }
});

module.exports = router;
