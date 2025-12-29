const express = require('express');
const router = express.Router();
const { Doctor, Department } = require('../models');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Get all doctors (public)
router.get('/', async (req, res) => {
    try {
        const { department, specialization, featured, available, search } = req.query;

        const filter = {};
        if (department) filter.department = department;
        if (specialization) filter.specialization = new RegExp(specialization, 'i');
        if (featured === 'true') filter.isFeatured = true;
        if (available === 'true') filter.isAvailable = true;
        if (search) {
            filter.$or = [
                { name: new RegExp(search, 'i') },
                { specialization: new RegExp(search, 'i') },
                { title: new RegExp(search, 'i') }
            ];
        }

        const doctors = await Doctor.find(filter)
            .populate('department', 'name icon')
            .sort({ isFeatured: -1, rating: -1 });

        res.json({ data: doctors });
    } catch (error) {
        console.error('Get doctors error:', error);
        res.status(500).json({ error: 'Failed to fetch doctors' });
    }
});

// Get featured doctors
router.get('/featured', async (req, res) => {
    try {
        const doctors = await Doctor.find({ isFeatured: true, isAvailable: true })
            .populate('department', 'name icon')
            .sort({ rating: -1 })
            .limit(6);

        res.json({ data: doctors });
    } catch (error) {
        console.error('Get featured doctors error:', error);
        res.status(500).json({ error: 'Failed to fetch featured doctors' });
    }
});

// Get single doctor
router.get('/:id', async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id)
            .populate('department', 'name icon description');

        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }

        res.json({ data: doctor });
    } catch (error) {
        console.error('Get doctor error:', error);
        res.status(500).json({ error: 'Failed to fetch doctor' });
    }
});

// Get doctors by department
router.get('/department/:departmentId', async (req, res) => {
    try {
        const doctors = await Doctor.find({
            department: req.params.departmentId,
            isAvailable: true
        })
            .populate('department', 'name icon')
            .sort({ rating: -1 });

        res.json({ data: doctors });
    } catch (error) {
        console.error('Get doctors by department error:', error);
        res.status(500).json({ error: 'Failed to fetch doctors' });
    }
});

// Admin: Create doctor
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const doctor = await Doctor.create(req.body);
        res.status(201).json({ message: 'Doctor created', data: doctor });
    } catch (error) {
        console.error('Create doctor error:', error);
        res.status(500).json({ error: 'Failed to create doctor' });
    }
});

// Admin: Update doctor
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ).populate('department', 'name icon');

        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }

        res.json({ message: 'Doctor updated', data: doctor });
    } catch (error) {
        console.error('Update doctor error:', error);
        res.status(500).json({ error: 'Failed to update doctor' });
    }
});

// Admin: Delete doctor
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const doctor = await Doctor.findByIdAndDelete(req.params.id);

        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }

        res.json({ message: 'Doctor deleted' });
    } catch (error) {
        console.error('Delete doctor error:', error);
        res.status(500).json({ error: 'Failed to delete doctor' });
    }
});

// Admin: Toggle doctor availability
router.put('/:id/availability', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { isAvailable } = req.body;

        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            { isAvailable },
            { new: true }
        );

        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }

        res.json({ message: 'Doctor availability updated', data: doctor });
    } catch (error) {
        console.error('Toggle availability error:', error);
        res.status(500).json({ error: 'Failed to update availability' });
    }
});

module.exports = router;
