const express = require('express');
const router = express.Router();
const { Appointment, Patient, Doctor, Department, Contact } = require('../models');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Get dashboard stats
router.get('/dashboard', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

        // Basic counts
        const [
            totalPatients,
            totalDoctors,
            totalDepartments,
            todayAppointments,
            pendingAppointments,
            newContactMessages
        ] = await Promise.all([
            Patient.countDocuments(),
            Doctor.countDocuments({ isAvailable: true }),
            Department.countDocuments({ isActive: true }),
            Appointment.countDocuments({
                appointmentDate: { $gte: today, $lt: tomorrow }
            }),
            Appointment.countDocuments({ status: 'pending' }),
            Contact.countDocuments({ status: 'new' })
        ]);

        // Monthly stats
        const thisMonthPatients = await Patient.countDocuments({
            createdAt: { $gte: thisMonth }
        });
        const lastMonthPatients = await Patient.countDocuments({
            createdAt: { $gte: lastMonth, $lt: thisMonth }
        });

        const thisMonthAppointments = await Appointment.countDocuments({
            createdAt: { $gte: thisMonth }
        });
        const lastMonthAppointments = await Appointment.countDocuments({
            createdAt: { $gte: lastMonth, $lt: thisMonth }
        });

        // Calculate trends
        const patientsTrend = lastMonthPatients > 0
            ? ((thisMonthPatients - lastMonthPatients) / lastMonthPatients * 100).toFixed(1)
            : 100;
        const appointmentsTrend = lastMonthAppointments > 0
            ? ((thisMonthAppointments - lastMonthAppointments) / lastMonthAppointments * 100).toFixed(1)
            : 100;

        // Revenue calculation (based on completed appointments)
        const thisMonthRevenue = await Appointment.aggregate([
            {
                $match: {
                    status: 'completed',
                    createdAt: { $gte: thisMonth }
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: '$consultationFee' }
                }
            }
        ]);

        const lastMonthRevenue = await Appointment.aggregate([
            {
                $match: {
                    status: 'completed',
                    createdAt: { $gte: lastMonth, $lt: thisMonth }
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: '$consultationFee' }
                }
            }
        ]);

        const currentRevenue = thisMonthRevenue[0]?.total || 0;
        const previousRevenue = lastMonthRevenue[0]?.total || 0;
        const revenueTrend = previousRevenue > 0
            ? ((currentRevenue - previousRevenue) / previousRevenue * 100).toFixed(1)
            : 100;

        res.json({
            data: {
                stats: {
                    totalPatients,
                    totalDoctors,
                    totalDepartments,
                    todayAppointments,
                    pendingAppointments,
                    newContactMessages,
                    monthlyRevenue: currentRevenue
                },
                trends: {
                    patients: parseFloat(patientsTrend),
                    appointments: parseFloat(appointmentsTrend),
                    revenue: parseFloat(revenueTrend)
                }
            }
        });
    } catch (error) {
        console.error('Dashboard stats error:', error);
        res.status(500).json({ error: 'Failed to fetch dashboard stats' });
    }
});

// Get appointment analytics
router.get('/appointments', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { period = 'week' } = req.query;

        let startDate = new Date();
        let groupFormat;

        switch (period) {
            case 'month':
                startDate.setMonth(startDate.getMonth() - 1);
                groupFormat = { $dateToString: { format: '%Y-%m-%d', date: '$appointmentDate' } };
                break;
            case 'year':
                startDate.setFullYear(startDate.getFullYear() - 1);
                groupFormat = { $dateToString: { format: '%Y-%m', date: '$appointmentDate' } };
                break;
            default: // week
                startDate.setDate(startDate.getDate() - 7);
                groupFormat = { $dateToString: { format: '%Y-%m-%d', date: '$appointmentDate' } };
        }

        // Appointments by date
        const appointmentsByDate = await Appointment.aggregate([
            { $match: { appointmentDate: { $gte: startDate } } },
            { $group: { _id: groupFormat, count: { $sum: 1 } } },
            { $sort: { _id: 1 } }
        ]);

        // Appointments by status
        const appointmentsByStatus = await Appointment.aggregate([
            { $match: { appointmentDate: { $gte: startDate } } },
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        // Appointments by department
        const appointmentsByDept = await Appointment.aggregate([
            { $match: { appointmentDate: { $gte: startDate } } },
            {
                $lookup: {
                    from: 'departments',
                    localField: 'department',
                    foreignField: '_id',
                    as: 'dept'
                }
            },
            { $unwind: '$dept' },
            { $group: { _id: '$dept.name', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        res.json({
            data: {
                byDate: appointmentsByDate,
                byStatus: appointmentsByStatus,
                byDepartment: appointmentsByDept
            }
        });
    } catch (error) {
        console.error('Appointment analytics error:', error);
        res.status(500).json({ error: 'Failed to fetch analytics' });
    }
});

// Get revenue analytics
router.get('/revenue', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { period = 'month' } = req.query;

        let startDate = new Date();
        let groupFormat;

        switch (period) {
            case 'year':
                startDate.setFullYear(startDate.getFullYear() - 1);
                groupFormat = { $dateToString: { format: '%Y-%m', date: '$createdAt' } };
                break;
            default: // month
                startDate.setMonth(startDate.getMonth() - 1);
                groupFormat = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
        }

        const revenueByDate = await Appointment.aggregate([
            {
                $match: {
                    status: 'completed',
                    createdAt: { $gte: startDate }
                }
            },
            {
                $group: {
                    _id: groupFormat,
                    revenue: { $sum: '$consultationFee' },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // Revenue by department
        const revenueByDept = await Appointment.aggregate([
            {
                $match: {
                    status: 'completed',
                    createdAt: { $gte: startDate }
                }
            },
            {
                $lookup: {
                    from: 'departments',
                    localField: 'department',
                    foreignField: '_id',
                    as: 'dept'
                }
            },
            { $unwind: '$dept' },
            {
                $group: {
                    _id: '$dept.name',
                    revenue: { $sum: '$consultationFee' }
                }
            },
            { $sort: { revenue: -1 } }
        ]);

        res.json({
            data: {
                byDate: revenueByDate,
                byDepartment: revenueByDept
            }
        });
    } catch (error) {
        console.error('Revenue analytics error:', error);
        res.status(500).json({ error: 'Failed to fetch revenue analytics' });
    }
});

// Get doctor performance
router.get('/doctors', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const doctorStats = await Appointment.aggregate([
            {
                $match: {
                    createdAt: { $gte: thirtyDaysAgo }
                }
            },
            {
                $group: {
                    _id: '$doctor',
                    totalAppointments: { $sum: 1 },
                    completedAppointments: {
                        $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
                    },
                    revenue: {
                        $sum: { $cond: [{ $eq: ['$status', 'completed'] }, '$consultationFee', 0] }
                    }
                }
            },
            {
                $lookup: {
                    from: 'doctors',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'doctor'
                }
            },
            { $unwind: '$doctor' },
            {
                $project: {
                    doctorName: '$doctor.name',
                    specialization: '$doctor.specialization',
                    rating: '$doctor.rating',
                    totalAppointments: 1,
                    completedAppointments: 1,
                    revenue: 1
                }
            },
            { $sort: { completedAppointments: -1 } },
            { $limit: 10 }
        ]);

        res.json({ data: doctorStats });
    } catch (error) {
        console.error('Doctor analytics error:', error);
        res.status(500).json({ error: 'Failed to fetch doctor analytics' });
    }
});

module.exports = router;
