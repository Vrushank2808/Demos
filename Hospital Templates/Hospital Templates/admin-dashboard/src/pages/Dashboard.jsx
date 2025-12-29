import { Users, Calendar, Stethoscope, DollarSign, TrendingUp, TrendingDown, ArrowRight, Clock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
    const stats = [
        { label: 'Total Patients', value: '2,845', icon: <Users size={24} aria-hidden="true" />, trend: '+12.5%', trendUp: true, color: 'primary' },
        { label: 'Appointments Today', value: '48', icon: <Calendar size={24} aria-hidden="true" />, trend: '+8.2%', trendUp: true, color: 'success' },
        { label: 'Active Doctors', value: '32', icon: <Stethoscope size={24} aria-hidden="true" />, trend: '+2', trendUp: true, color: 'info' },
        { label: 'Revenue (Month)', value: '$52,426', icon: <DollarSign size={24} aria-hidden="true" />, trend: '+15.3%', trendUp: true, color: 'warning' }
    ];

    const appointmentData = [
        { name: 'Mon', appointments: 24, revenue: 2400 },
        { name: 'Tue', appointments: 18, revenue: 1800 },
        { name: 'Wed', appointments: 32, revenue: 3200 },
        { name: 'Thu', appointments: 28, revenue: 2800 },
        { name: 'Fri', appointments: 42, revenue: 4200 },
        { name: 'Sat', appointments: 56, revenue: 5600 },
        { name: 'Sun', appointments: 38, revenue: 3800 }
    ];

    const departmentData = [
        { name: 'Cardiology', patients: 245 },
        { name: 'Neurology', patients: 189 },
        { name: 'Orthopedics', patients: 156 },
        { name: 'Pediatrics', patients: 212 },
        { name: 'Dermatology', patients: 134 },
        { name: 'Emergency', patients: 298 }
    ];

    const recentAppointments = [
        { id: 'APT001', patient: 'John Smith', doctor: 'Dr. Sarah Johnson', department: 'Cardiology', time: '9:00 AM', status: 'Confirmed' },
        { id: 'APT002', patient: 'Emily Davis', doctor: 'Dr. Michael Chen', department: 'Neurology', time: '9:30 AM', status: 'In Progress' },
        { id: 'APT003', patient: 'Robert Wilson', doctor: 'Dr. Amanda Rodriguez', department: 'Orthopedics', time: '10:00 AM', status: 'Pending' },
        { id: 'APT004', patient: 'Lisa Anderson', doctor: 'Dr. James Thompson', department: 'Pediatrics', time: '10:30 AM', status: 'Confirmed' },
        { id: 'APT005', patient: 'Michael Brown', doctor: 'Dr. Emily Davis', department: 'Cardiology', time: '11:00 AM', status: 'Completed' }
    ];

    const upcomingSchedule = [
        { time: '9:00 AM', patient: 'John Smith', type: 'Consultation', doctor: 'Dr. Sarah Johnson' },
        { time: '9:30 AM', patient: 'Emily Davis', type: 'Follow-up', doctor: 'Dr. Michael Chen' },
        { time: '10:00 AM', patient: 'Robert Wilson', type: 'Check-up', doctor: 'Dr. Amanda Rodriguez' },
        { time: '10:30 AM', patient: 'Lisa Anderson', type: 'Vaccination', doctor: 'Dr. James Thompson' }
    ];

    const getStatusClass = (status) => {
        switch (status.toLowerCase()) {
            case 'completed': return 'badge-success';
            case 'in progress': return 'badge-warning';
            case 'pending': return 'badge-info';
            case 'confirmed': return 'badge-primary';
            case 'cancelled': return 'badge-danger';
            default: return '';
        }
    };

    return (
        <main className="dashboard" role="main">
            <header className="page-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Welcome back! Here's what's happening at the hospital today.</p>
                </div>
            </header>

            {/* Stats Grid */}
            <section className="stats-grid" aria-label="Key metrics">
                {stats.map((stat, index) => (
                    <article key={index} className="stat-card" aria-label={`${stat.label}: ${stat.value}`}>
                        <div className={`stat-icon ${stat.color}`} aria-hidden="true">
                            {stat.icon}
                        </div>
                        <div className="stat-info">
                            <h3>{stat.value}</h3>
                            <p>{stat.label}</p>
                            <div className={`stat-trend ${stat.trendUp ? 'up' : 'down'}`} aria-label={`Trend: ${stat.trend}`}>
                                {stat.trendUp ? <TrendingUp size={14} aria-hidden="true" /> : <TrendingDown size={14} aria-hidden="true" />}
                                {stat.trend}
                            </div>
                        </div>
                    </article>
                ))}
            </section>

            {/* Charts Row */}
            <section className="grid-2" aria-label="Analytics charts">
                <div className="card">
                    <div className="card-header">
                        <h2>Appointments Overview</h2>
                        <span className="text-muted">This Week</span>
                    </div>
                    <div className="card-body">
                        <div className="chart-container" role="img" aria-label="Appointments chart showing daily appointments for the week">
                            <ResponsiveContainer width="100%" height={280}>
                                <AreaChart data={appointmentData}>
                                    <defs>
                                        <linearGradient id="colorAppointments" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                    <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                                    <YAxis stroke="#9ca3af" fontSize={12} />
                                    <Tooltip
                                        contentStyle={{
                                            background: '#fff',
                                            border: '1px solid #e5e7eb',
                                            borderRadius: '8px',
                                            fontSize: '12px'
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="appointments"
                                        stroke="#0ea5e9"
                                        fillOpacity={1}
                                        fill="url(#colorAppointments)"
                                        strokeWidth={2}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <h2>Patients by Department</h2>
                        <span className="text-muted">This Month</span>
                    </div>
                    <div className="card-body">
                        <div className="chart-container" role="img" aria-label="Patients by department chart">
                            <ResponsiveContainer width="100%" height={280}>
                                <BarChart data={departmentData} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                    <XAxis type="number" stroke="#9ca3af" fontSize={12} />
                                    <YAxis dataKey="name" type="category" stroke="#9ca3af" fontSize={12} width={80} />
                                    <Tooltip
                                        contentStyle={{
                                            background: '#fff',
                                            border: '1px solid #e5e7eb',
                                            borderRadius: '8px',
                                            fontSize: '12px'
                                        }}
                                    />
                                    <Bar dataKey="patients" fill="#0ea5e9" radius={[0, 4, 4, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tables Row */}
            <section className="grid-3" aria-label="Recent activity">
                <div className="card">
                    <div className="card-header">
                        <h2>Recent Appointments</h2>
                        <a href="/appointments" className="view-all">View All <ArrowRight size={14} aria-hidden="true" /></a>
                    </div>
                    <div className="table-container">
                        <table aria-label="Recent appointments table">
                            <thead>
                                <tr>
                                    <th scope="col">ID</th>
                                    <th scope="col">Patient</th>
                                    <th scope="col">Doctor</th>
                                    <th scope="col">Time</th>
                                    <th scope="col">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentAppointments.map((apt, index) => (
                                    <tr key={index}>
                                        <td className="font-medium">{apt.id}</td>
                                        <td>{apt.patient}</td>
                                        <td>{apt.doctor}</td>
                                        <td>{apt.time}</td>
                                        <td><span className={`badge ${getStatusClass(apt.status)}`}>{apt.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <h2>Today's Schedule</h2>
                        <a href="/appointments" className="view-all">View All <ArrowRight size={14} aria-hidden="true" /></a>
                    </div>
                    <div className="card-body schedule-list" role="list" aria-label="Today's schedule">
                        {upcomingSchedule.map((item, index) => (
                            <div key={index} className="schedule-item" role="listitem">
                                <div className="schedule-time">
                                    <Clock size={14} />
                                    <span>{item.time}</span>
                                </div>
                                <div className="schedule-info">
                                    <span className="schedule-patient">{item.patient}</span>
                                    <span className="schedule-meta">{item.type} • {item.doctor}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Dashboard;
