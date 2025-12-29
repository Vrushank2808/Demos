const express = require('express');
const router = express.Router();
const { Patient, Appointment } = require('../models');
const { authenticateToken, requireAdmin, requireStaff } = require('../middleware/auth');

// Get all patients (staff only)
router.get('/', authenticateToken, requireStaff, async (req, res) => {
    try {
        const { status, search, bloodGroup } = req.query;

        const filter = {};
        if (status) filter.status = status;
        if (bloodGroup) filter.bloodGroup = bloodGroup;
        if (search) {
            filter.$or = [
                { firstName: new RegExp(search, 'i') },
                { lastName: new RegExp(search, 'i') },
                { email: new RegExp(search, 'i') },
                { patientId: new RegExp(search, 'i') },
                { phone: new RegExp(search, 'i') }
            ];
        }

        const patients = await Patient.find(filter)
            .sort('-createdAt')
            .limit(100);

        res.json({ data: patients });
    } catch (error) {
        console.error('Get patients error:', error);
        res.status(500).json({ error: 'Failed to fetch patients' });
    }
});

// Get patient stats (admin only)
router.get('/stats', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const total = await Patient.countDocuments();
        const active = await Patient.countDocuments({ status: 'active' });
        const newThisMonth = await Patient.countDocuments({
            createdAt: { $gte: new Date(new Date().setDate(1)) }
        });

        // Get blood group distribution
        const bloodGroups = await Patient.aggregate([
            { $match: { bloodGroup: { $exists: true, $ne: null } } },
            { $group: { _id: '$bloodGroup', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);

        // Get gender distribution
        const genderStats = await Patient.aggregate([
            { $match: { gender: { $exists: true, $ne: null } } },
            { $group: { _id: '$gender', count: { $sum: 1 } } }
        ]);

        res.json({
            data: {
                total,
                active,
                newThisMonth,
                bloodGroups,
                genderStats
            }
        });
    } catch (error) {
        console.error('Get patient stats error:', error);
        res.status(500).json({ error: 'Failed to fetch patient stats' });
    }
});

// Get single patient
router.get('/:id', authenticateToken, requireStaff, async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);

        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        // Get patient's appointments
        const appointments = await Appointment.find({ patient: patient._id })
            .populate('doctor', 'name specialization')
            .populate('department', 'name')
            .sort('-appointmentDate')
            .limit(10);

        res.json({ data: { ...patient.toObject(), appointments } });
    } catch (error) {
        console.error('Get patient error:', error);
        res.status(500).json({ error: 'Failed to fetch patient' });
    }
});

// Create patient
router.post('/', async (req, res) => {
    try {
        const { email } = req.body;

        // Check if patient exists
        const existingPatient = await Patient.findOne({ email });
        if (existingPatient) {
            return res.status(400).json({ error: 'Patient with this email already exists' });
        }

        const patient = await Patient.create(req.body);
        res.status(201).json({ message: 'Patient registered', data: patient });
    } catch (error) {
        console.error('Create patient error:', error);
        res.status(500).json({ error: 'Failed to create patient' });
    }
});

// Update patient
router.put('/:id', authenticateToken, requireStaff, async (req, res) => {
    try {
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        res.json({ message: 'Patient updated', data: patient });
    } catch (error) {
        console.error('Update patient error:', error);
        res.status(500).json({ error: 'Failed to update patient' });
    }
});

// Add medical history entry
router.post('/:id/medical-history', authenticateToken, requireStaff, async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);

        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        patient.medicalHistory.push(req.body);
        await patient.save();

        res.json({ message: 'Medical history updated', data: patient });
    } catch (error) {
        console.error('Add medical history error:', error);
        res.status(500).json({ error: 'Failed to add medical history' });
    }
});

// Add allergy
router.post('/:id/allergies', authenticateToken, requireStaff, async (req, res) => {
    try {
        const { allergy } = req.body;

        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            { $addToSet: { allergies: allergy } },
            { new: true }
        );

        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        res.json({ message: 'Allergy added', data: patient });
    } catch (error) {
        console.error('Add allergy error:', error);
        res.status(500).json({ error: 'Failed to add allergy' });
    }
});

// Delete patient (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);

        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        res.json({ message: 'Patient deleted' });
    } catch (error) {
        console.error('Delete patient error:', error);
        res.status(500).json({ error: 'Failed to delete patient' });
    }
});

module.exports = router;
