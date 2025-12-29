import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Calendar, CalendarPlus, Clock, FileText, Activity, Heart,
    ChevronRight, Bell, TrendingUp, Users
} from 'lucide-react';
import { useAuth } from '../App';
import './Dashboard.css';

const Dashboard = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setLoading(false), 500);
    }, []);

    const stats = [
        { icon: Calendar, label: 'Upcoming Appointments', value: '2', color: '#0ea5e9', bg: '#e0f2fe' },
        { icon: FileText, label: 'Medical Records', value: '12', color: '#8b5cf6', bg: '#ede9fe' },
        { icon: Activity, label: 'Lab Results', value: '5', color: '#22c55e', bg: '#dcfce7' },
        { icon: Heart, label: 'Prescriptions', value: '3', color: '#ef4444', bg: '#fee2e2' },
    ];

    const upcomingAppointments = [
        { id: 1, doctor: 'Dr. Sarah Johnson', specialty: 'Cardiologist', date: '2024-01-15', time: '10:00 AM', status: 'confirmed' },
        { id: 2, doctor: 'Dr. Michael Chen', specialty: 'General Medicine', date: '2024-01-20', time: '2:30 PM', status: 'pending' },
    ];

    const recentActivities = [
        { id: 1, type: 'appointment', text: 'Appointment confirmed with Dr. Sarah Johnson', time: '2 hours ago' },
        { id: 2, type: 'record', text: 'Lab results uploaded for Blood Test', time: '1 day ago' },
        { id: 3, type: 'prescription', text: 'New prescription added by Dr. Chen', time: '3 days ago' },
    ];

    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="loading-spinner"></div>
            </div>
        );
    }

    return (
        <div className="dashboard fade-in">
            {/* Welcome Section */}
            <div className="welcome-section">
                <div className="welcome-text">
                    <h1>Welcome back, {user?.name?.split(' ')[0] || 'Patient'}!</h1>
                    <p>Here's an overview of your health dashboard</p>
                </div>
                <Link to="/book-appointment" className="btn btn-primary">
                    <CalendarPlus size={18} />
                    Book Appointment
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                        <div className="stat-icon" style={{ background: stat.bg, color: stat.color }}>
                            <stat.icon size={24} />
                        </div>
                        <div className="stat-info">
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Content Grid */}
            <div className="dashboard-grid">
                {/* Upcoming Appointments */}
                <div className="card">
                    <div className="card-header">
                        <h3>
                            <Calendar size={18} />
                            Upcoming Appointments
                        </h3>
                        <Link to="/appointments" className="view-all">
                            View All <ChevronRight size={16} />
                        </Link>
                    </div>
                    <div className="appointments-list">
                        {upcomingAppointments.map((apt) => (
                            <div key={apt.id} className="appointment-item">
                                <div className="apt-avatar">
                                    <Users size={20} />
                                </div>
                                <div className="apt-details">
                                    <h4>{apt.doctor}</h4>
                                    <p>{apt.specialty}</p>
                                </div>
                                <div className="apt-time">
                                    <span className="apt-date">{new Date(apt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                                    <span className="apt-clock">
                                        <Clock size={12} /> {apt.time}
                                    </span>
                                </div>
                                <span className={`badge badge-${apt.status === 'confirmed' ? 'success' : 'warning'}`}>
                                    {apt.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="card">
                    <div className="card-header">
                        <h3>
                            <Bell size={18} />
                            Recent Activity
                        </h3>
                    </div>
                    <div className="activity-list">
                        {recentActivities.map((activity) => (
                            <div key={activity.id} className="activity-item">
                                <div className="activity-dot"></div>
                                <div className="activity-content">
                                    <p>{activity.text}</p>
                                    <span>{activity.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
                <h3>Quick Actions</h3>
                <div className="actions-grid">
                    <Link to="/book-appointment" className="action-card">
                        <CalendarPlus size={28} />
                        <span>Book Appointment</span>
                    </Link>
                    <Link to="/medical-records" className="action-card">
                        <FileText size={28} />
                        <span>View Records</span>
                    </Link>
                    <Link to="/appointments" className="action-card">
                        <Calendar size={28} />
                        <span>My Appointments</span>
                    </Link>
                    <Link to="/profile" className="action-card">
                        <Users size={28} />
                        <span>My Profile</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
