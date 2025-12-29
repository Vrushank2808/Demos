const express = require('express');
const router = express.Router();
const { Appointment, Doctor, Patient } = require('../models');
const { authenticateToken, requireAdmin, requireStaff } = require('../middleware/auth');
const { sendEmail, emailTemplates } = require('../config/email');

// Create appointment (public - for booking)
router.post('/', async (req, res) => {
    try {
        const {
            patientName, patientEmail, patientPhone,
            doctorId, appointmentDate, appointmentTime,
            type, reason, symptoms
        } = req.body;

        // Get doctor info
        const doctor = await Doctor.findById(doctorId).populate('department');
        if (!doctor) {
            return res.status(400).json({ error: 'Doctor not found' });
        }

        // Check if slot is available
        const existingAppointment = await Appointment.findOne({
            doctor: doctorId,
            appointmentDate: new Date(appointmentDate),
            appointmentTime,
            status: { $nin: ['cancelled', 'completed'] }
        });

        if (existingAppointment) {
            return res.status(400).json({ error: 'This time slot is not available' });
        }

        const appointment = await Appointment.create({
            patientName,
            patientEmail,
            patientPhone,
            doctor: doctorId,
            department: doctor.department._id,
            appointmentDate: new Date(appointmentDate),
            appointmentTime,
            type: type || 'consultation',
            reason,
            symptoms,
            consultationFee: doctor.consultationFee
        });

        // Send confirmation email
        try {
            const emailData = emailTemplates.appointmentConfirmation({
                patientName,
                appointmentId: appointment.appointmentId,
                doctorName: doctor.name,
                department: doctor.department.name,
                date: new Date(appointmentDate).toLocaleDateString('en-US', {
                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                }),
                time: appointmentTime
            });

            await sendEmail({
                to: patientEmail,
                subject: emailData.subject,
                html: emailData.html
            });
        } catch (emailError) {
            console.error('Failed to send confirmation email:', emailError);
        }

        res.status(201).json({
            message: 'Appointment booked successfully',
            data: appointment
        });
    } catch (error) {
        console.error('Create appointment error:', error);
        res.status(500).json({ error: 'Failed to book appointment' });
    }
});

// Get available slots for a doctor
router.get('/slots/:doctorId', async (req, res) => {
    try {
        const { date } = req.query;
        const doctorId = req.params.doctorId;

        const doctor = await Doctor.findById(doctorId);
        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }

        // Default time slots
        const allSlots = [
            '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
            '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
            '05:00 PM', '05:30 PM'
        ];

        // Get booked appointments for the date
        const bookedAppointments = await Appointment.find({
            doctor: doctorId,
            appointmentDate: new Date(date),
            status: { $nin: ['cancelled'] }
        }).select('appointmentTime');

        const bookedSlots = bookedAppointments.map(a => a.appointmentTime);
        const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));

        res.json({ data: availableSlots });
    } catch (error) {
        console.error('Get slots error:', error);
        res.status(500).json({ error: 'Failed to fetch available slots' });
    }
});

// Get single appointment
router.get('/:id', async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id)
            .populate('doctor', 'name specialization image')
            .populate('department', 'name');

        if (!appointment) {
            return res.status(404).json({ error: 'Appointment not found' });
        }

        res.json({ data: appointment });
    } catch (error) {
        console.error('Get appointment error:', error);
        res.status(500).json({ error: 'Failed to fetch appointment' });
    }
});

// Get appointments by appointment ID
router.get('/track/:appointmentId', async (req, res) => {
    try {
        const appointment = await Appointment.findOne({
            appointmentId: req.params.appointmentId
        })
            .populate('doctor', 'name specialization image')
            .populate('department', 'name');

        if (!appointment) {
            return res.status(404).json({ error: 'Appointment not found' });
        }

        res.json({ data: appointment });
    } catch (error) {
        console.error('Track appointment error:', error);
        res.status(500).json({ error: 'Failed to fetch appointment' });
    }
});

// Admin/Staff: Get all appointments
router.get('/', authenticateToken, requireStaff, async (req, res) => {
    try {
        const { status, doctor, department, date, startDate, endDate } = req.query;

        const filter = {};
        if (status) filter.status = status;
        if (doctor) filter.doctor = doctor;
        if (department) filter.department = department;
        if (date) {
            filter.appointmentDate = new Date(date);
        } else if (startDate || endDate) {
            filter.appointmentDate = {};
            if (startDate) filter.appointmentDate.$gte = new Date(startDate);
            if (endDate) filter.appointmentDate.$lte = new Date(endDate);
        }

        const appointments = await Appointment.find(filter)
            .populate('doctor', 'name specialization image')
            .populate('department', 'name')
            .populate('patient', 'firstName lastName patientId')
            .sort('-appointmentDate -appointmentTime');

        res.json({ data: appointments });
    } catch (error) {
        console.error('Get appointments error:', error);
        res.status(500).json({ error: 'Failed to fetch appointments' });
    }
});

// Get today's appointments
router.get('/today/list', authenticateToken, requireStaff, async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const appointments = await Appointment.find({
            appointmentDate: { $gte: today, $lt: tomorrow }
        })
            .populate('doctor', 'name specialization')
            .populate('department', 'name')
            .sort('appointmentTime');

        res.json({ data: appointments });
    } catch (error) {
        console.error('Get today appointments error:', error);
        res.status(500).json({ error: 'Failed to fetch appointments' });
    }
});

// Update appointment status
router.put('/:id/status', authenticateToken, requireStaff, async (req, res) => {
    try {
        const { status } = req.body;

        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        )
            .populate('doctor', 'name')
            .populate('department', 'name');

        if (!appointment) {
            return res.status(404).json({ error: 'Appointment not found' });
        }

        res.json({ message: 'Appointment status updated', data: appointment });
    } catch (error) {
        console.error('Update status error:', error);
        res.status(500).json({ error: 'Failed to update appointment status' });
    }
});

// Add diagnosis and prescription
router.put('/:id/diagnosis', authenticateToken, requireStaff, async (req, res) => {
    try {
        const { diagnosis, prescription, notes, followUpDate } = req.body;

        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            {
                diagnosis,
                prescription,
                notes,
                followUpDate,
                status: 'completed'
            },
            { new: true }
        );

        if (!appointment) {
            return res.status(404).json({ error: 'Appointment not found' });
        }

        res.json({ message: 'Diagnosis added', data: appointment });
    } catch (error) {
        console.error('Add diagnosis error:', error);
        res.status(500).json({ error: 'Failed to add diagnosis' });
    }
});

// Cancel appointment
router.put('/:id/cancel', async (req, res) => {
    try {
        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status: 'cancelled' },
            { new: true }
        );

        if (!appointment) {
            return res.status(404).json({ error: 'Appointment not found' });
        }

        res.json({ message: 'Appointment cancelled', data: appointment });
    } catch (error) {
        console.error('Cancel appointment error:', error);
        res.status(500).json({ error: 'Failed to cancel appointment' });
    }
});

// Reschedule appointment
router.put('/:id/reschedule', async (req, res) => {
    try {
        const { appointmentDate, appointmentTime } = req.body;

        // Check if new slot is available
        const appointment = await Appointment.findById(req.params.id);
        if (!appointment) {
            return res.status(404).json({ error: 'Appointment not found' });
        }

        const existingAppointment = await Appointment.findOne({
            _id: { $ne: req.params.id },
            doctor: appointment.doctor,
            appointmentDate: new Date(appointmentDate),
            appointmentTime,
            status: { $nin: ['cancelled'] }
        });

        if (existingAppointment) {
            return res.status(400).json({ error: 'This time slot is not available' });
        }

        appointment.appointmentDate = new Date(appointmentDate);
        appointment.appointmentTime = appointmentTime;
        appointment.status = 'pending';
        await appointment.save();

        res.json({ message: 'Appointment rescheduled', data: appointment });
    } catch (error) {
        console.error('Reschedule error:', error);
        res.status(500).json({ error: 'Failed to reschedule appointment' });
    }
});

module.exports = router;
