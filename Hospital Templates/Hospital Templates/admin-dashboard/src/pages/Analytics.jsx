import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Users, Calendar, DollarSign, Activity, Download, Filter } from 'lucide-react';
import './Analytics.css';

const Analytics = () => {
    const [dateRange, setDateRange] = useState('month');

    // Monthly appointment data
    const appointmentData = [
        { month: 'Jan', appointments: 420, completed: 385, cancelled: 35 },
        { month: 'Feb', appointments: 450, completed: 420, cancelled: 30 },
        { month: 'Mar', appointments: 520, completed: 480, cancelled: 40 },
        { month: 'Apr', appointments: 480, completed: 445, cancelled: 35 },
        { month: 'May', appointments: 550, completed: 510, cancelled: 40 },
        { month: 'Jun', appointments: 600, completed: 565, cancelled: 35 },
        { month: 'Jul', appointments: 580, completed: 540, cancelled: 40 },
        { month: 'Aug', appointments: 620, completed: 580, cancelled: 40 },
        { month: 'Sep', appointments: 650, completed: 610, cancelled: 40 },
        { month: 'Oct', appointments: 700, completed: 660, cancelled: 40 },
        { month: 'Nov', appointments: 680, completed: 640, cancelled: 40 },
        { month: 'Dec', appointments: 720, completed: 675, cancelled: 45 }
    ];

    // Revenue data
    const revenueData = [
        { month: 'Jan', revenue: 145000, expenses: 98000 },
        { month: 'Feb', revenue: 156000, expenses: 102000 },
        { month: 'Mar', revenue: 178000, expenses: 115000 },
        { month: 'Apr', revenue: 165000, expenses: 108000 },
        { month: 'May', revenue: 189000, expenses: 125000 },
        { month: 'Jun', revenue: 198000, expenses: 132000 },
        { month: 'Jul', revenue: 186000, expenses: 128000 },
        { month: 'Aug', revenue: 205000, expenses: 138000 },
        { month: 'Sep', revenue: 215000, expenses: 145000 },
        { month: 'Oct', revenue: 225000, expenses: 152000 },
        { month: 'Nov', revenue: 218000, expenses: 148000 },
        { month: 'Dec', revenue: 235000, expenses: 158000 }
    ];

    // Department distribution
    const departmentData = [
        { name: 'Cardiology', value: 28, color: '#dc2626' },
        { name: 'Neurology', value: 18, color: '#7c3aed' },
        { name: 'Orthopedics', value: 22, color: '#059669' },
        { name: 'Pediatrics', value: 20, color: '#f59e0b' },
        { name: 'Dermatology', value: 8, color: '#ec4899' },
        { name: 'Emergency', value: 15, color: '#0284c7' }
    ];

    // Patient demographics
    const patientAgeData = [
        { age: '0-18', patients: 520 },
        { age: '19-35', patients: 840 },
        { age: '36-50', patients: 720 },
        { age: '51-65', patients: 480 },
        { age: '65+', patients: 287 }
    ];

    // Weekly patient visits
    const weeklyData = [
        { day: 'Mon', visits: 145 },
        { day: 'Tue', visits: 168 },
        { day: 'Wed', visits: 185 },
        { day: 'Thu', visits: 172 },
        { day: 'Fri', visits: 190 },
        { day: 'Sat', visits: 125 },
        { day: 'Sun', visits: 85 }
    ];

    const statsCards = [
        { title: 'Total Patients', value: '2,847', change: '+12.5%', trend: 'up', icon: Users, color: 'blue' },
        { title: 'Monthly Revenue', value: '$235,000', change: '+8.2%', trend: 'up', icon: DollarSign, color: 'green' },
        { title: 'Appointments', value: '720', change: '+15.3%', trend: 'up', icon: Calendar, color: 'purple' },
        { title: 'Recovery Rate', value: '94.2%', change: '-1.5%', trend: 'down', icon: Activity, color: 'orange' }
    ];

    return (
        <div className="analytics-page">
            <header className="page-header">
                <div>
                    <h1>Analytics & Reports</h1>
                    <p>Comprehensive insights into hospital performance</p>
                </div>
                <div className="header-actions">
                    <div className="filter-group">
                        <Filter size={18} />
                        <select value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
                            <option value="week">This Week</option>
                            <option value="month">This Month</option>
                            <option value="quarter">This Quarter</option>
                            <option value="year">This Year</option>
                        </select>
                    </div>
                    <button className="btn btn-outline">
                        <Download size={18} />
                        Export Report
                    </button>
                </div>
            </header>

            {/* Stats Cards */}
            <div className="analytics-stats">
                {statsCards.map((stat, index) => (
                    <div className="analytics-stat-card" key={index}>
                        <div className={`stat-icon ${stat.color}`}>
                            <stat.icon size={22} />
                        </div>
                        <div className="stat-content">
                            <span className="stat-title">{stat.title}</span>
                            <span className="stat-value">{stat.value}</span>
                            <span className={`stat-change ${stat.trend}`}>
                                {stat.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                {stat.change}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="charts-row">
                <div className="chart-card large">
                    <div className="chart-header">
                        <h3>Appointment Trends</h3>
                        <div className="chart-legend">
                            <span className="legend-item"><span className="dot completed"></span> Completed</span>
                            <span className="legend-item"><span className="dot cancelled"></span> Cancelled</span>
                        </div>
                    </div>
                    <div className="chart-content">
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={appointmentData}>
                                <defs>
                                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorCancelled" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                                <YAxis stroke="#9ca3af" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                />
                                <Area type="monotone" dataKey="completed" stroke="#0ea5e9" fill="url(#colorCompleted)" strokeWidth={2} />
                                <Area type="monotone" dataKey="cancelled" stroke="#f43f5e" fill="url(#colorCancelled)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="chart-card small">
                    <div className="chart-header">
                        <h3>Department Distribution</h3>
                    </div>
                    <div className="chart-content pie-chart">
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={departmentData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {departmentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="pie-legend">
                            {departmentData.map((dept, index) => (
                                <div key={index} className="pie-legend-item">
                                    <span className="pie-dot" style={{ backgroundColor: dept.color }}></span>
                                    <span className="pie-label">{dept.name}</span>
                                    <span className="pie-value">{dept.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="charts-row">
                <div className="chart-card medium">
                    <div className="chart-header">
                        <h3>Revenue vs Expenses</h3>
                    </div>
                    <div className="chart-content">
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={revenueData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                                <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(value) => `$${value / 1000}k`} />
                                <Tooltip
                                    contentStyle={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                    formatter={(value) => [`$${value.toLocaleString()}`, '']}
                                />
                                <Legend />
                                <Bar dataKey="revenue" name="Revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="expenses" name="Expenses" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="chart-card medium">
                    <div className="chart-header">
                        <h3>Weekly Patient Visits</h3>
                    </div>
                    <div className="chart-content">
                        <ResponsiveContainer width="100%" height={280}>
                            <LineChart data={weeklyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} />
                                <YAxis stroke="#9ca3af" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="visits"
                                    stroke="#8b5cf6"
                                    strokeWidth={3}
                                    dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 5 }}
                                    activeDot={{ r: 7 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Patient Demographics */}
            <div className="chart-card full-width">
                <div className="chart-header">
                    <h3>Patient Age Distribution</h3>
                </div>
                <div className="chart-content">
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={patientAgeData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} />
                            <XAxis type="number" stroke="#9ca3af" fontSize={12} />
                            <YAxis dataKey="age" type="category" stroke="#9ca3af" fontSize={12} width={60} />
                            <Tooltip
                                contentStyle={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                            />
                            <Bar dataKey="patients" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={30} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
