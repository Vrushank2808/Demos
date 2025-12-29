const express = require('express');
const router = express.Router();
const { Department, Doctor } = require('../models');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Get all departments (public)
router.get('/', async (req, res) => {
    try {
        const departments = await Department.find({ isActive: true })
            .sort('displayOrder');

        res.json({ data: departments });
    } catch (error) {
        console.error('Get departments error:', error);
        res.status(500).json({ error: 'Failed to fetch departments' });
    }
});

// Get department with doctors
router.get('/:id', async (req, res) => {
    try {
        const department = await Department.findById(req.params.id);

        if (!department) {
            return res.status(404).json({ error: 'Department not found' });
        }

        const doctors = await Doctor.find({
            department: department._id,
            isAvailable: true
        }).sort({ rating: -1 });

        res.json({
            data: {
                ...department.toObject(),
                doctors
            }
        });
    } catch (error) {
        console.error('Get department error:', error);
        res.status(500).json({ error: 'Failed to fetch department' });
    }
});

// Admin: Create department
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const department = await Department.create(req.body);
        res.status(201).json({ message: 'Department created', data: department });
    } catch (error) {
        console.error('Create department error:', error);
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Department name already exists' });
        }
        res.status(500).json({ error: 'Failed to create department' });
    }
});

// Admin: Update department
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const department = await Department.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!department) {
            return res.status(404).json({ error: 'Department not found' });
        }

        res.json({ message: 'Department updated', data: department });
    } catch (error) {
        console.error('Update department error:', error);
        res.status(500).json({ error: 'Failed to update department' });
    }
});

// Admin: Delete department
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        // Check if department has doctors
        const doctorCount = await Doctor.countDocuments({ department: req.params.id });
        if (doctorCount > 0) {
            return res.status(400).json({
                error: 'Cannot delete department with assigned doctors'
            });
        }

        const department = await Department.findByIdAndDelete(req.params.id);

        if (!department) {
            return res.status(404).json({ error: 'Department not found' });
        }

        res.json({ message: 'Department deleted' });
    } catch (error) {
        console.error('Delete department error:', error);
        res.status(500).json({ error: 'Failed to delete department' });
    }
});

// Admin: Toggle department status
router.put('/:id/status', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { isActive } = req.body;

        const department = await Department.findByIdAndUpdate(
            req.params.id,
            { isActive },
            { new: true }
        );

        if (!department) {
            return res.status(404).json({ error: 'Department not found' });
        }

        res.json({ message: 'Department status updated', data: department });
    } catch (error) {
        console.error('Toggle status error:', error);
        res.status(500).json({ error: 'Failed to update department status' });
    }
});

module.exports = router;
