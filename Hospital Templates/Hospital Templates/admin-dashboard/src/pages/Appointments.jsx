import { useState } from 'react';
import { Calendar, Search, Filter, Plus, Eye, Edit, Trash2, Clock, User, Stethoscope, X } from 'lucide-react';
import './Appointments.css';

const Appointments = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [showModal, setShowModal] = useState(false);

    const appointments = [
        { id: 'APT001', patient: 'John Smith', email: 'john@email.com', phone: '+1 234 567 890', doctor: 'Dr. Sarah Johnson', department: 'Cardiology', date: '2024-12-24', time: '9:00 AM', type: 'Consultation', status: 'Confirmed' },
        { id: 'APT002', patient: 'Emily Davis', email: 'emily@email.com', phone: '+1 234 567 891', doctor: 'Dr. Michael Chen', department: 'Neurology', date: '2024-12-24', time: '9:30 AM', type: 'Follow-up', status: 'In Progress' },
        { id: 'APT003', patient: 'Robert Wilson', email: 'robert@email.com', phone: '+1 234 567 892', doctor: 'Dr. Amanda Rodriguez', department: 'Orthopedics', date: '2024-12-24', time: '10:00 AM', type: 'Check-up', status: 'Pending' },
        { id: 'APT004', patient: 'Lisa Anderson', email: 'lisa@email.com', phone: '+1 234 567 893', doctor: 'Dr. James Thompson', department: 'Pediatrics', date: '2024-12-24', time: '10:30 AM', type: 'Vaccination', status: 'Confirmed' },
        { id: 'APT005', patient: 'Michael Brown', email: 'michael@email.com', phone: '+1 234 567 894', doctor: 'Dr. Emily Davis', department: 'Cardiology', date: '2024-12-24', time: '11:00 AM', type: 'Consultation', status: 'Completed' },
        { id: 'APT006', patient: 'Sarah Johnson', email: 'sarah@email.com', phone: '+1 234 567 895', doctor: 'Dr. Robert Wilson', department: 'Dermatology', date: '2024-12-24', time: '11:30 AM', type: 'Consultation', status: 'Cancelled' },
        { id: 'APT007', patient: 'David Kim', email: 'david@email.com', phone: '+1 234 567 896', doctor: 'Dr. Lisa Martinez', department: 'Emergency', date: '2024-12-24', time: '2:00 PM', type: 'Emergency', status: 'Confirmed' },
        { id: 'APT008', patient: 'Jennifer White', email: 'jennifer@email.com', phone: '+1 234 567 897', doctor: 'Dr. Sarah Johnson', department: 'Cardiology', date: '2024-12-24', time: '2:30 PM', type: 'Follow-up', status: 'Pending' }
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

    const filteredAppointments = appointments.filter(apt => {
        const matchesSearch = apt.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
            apt.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
            apt.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'all' || apt.status.toLowerCase() === filterStatus.toLowerCase();
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="appointments-page">
            <header className="page-header">
                <div>
                    <h1>Appointments</h1>
                    <p>Manage and schedule patient appointments</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={18} />
                    New Appointment
                </button>
            </header>

            {/* Stats */}
            <div className="appointments-stats">
                <div className="stat-box">
                    <div className="stat-box-icon blue"><Calendar size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">48</span>
                        <span className="stat-box-label">Today's Total</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon green"><Clock size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">32</span>
                        <span className="stat-box-label">Confirmed</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon yellow"><User size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">12</span>
                        <span className="stat-box-label">Pending</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon purple"><Stethoscope size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">18</span>
                        <span className="stat-box-label">Completed</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="filters-bar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search appointments..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="filter-group">
                    <Filter size={18} />
                    <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="in progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="card">
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Patient</th>
                                <th>Doctor</th>
                                <th>Department</th>
                                <th>Date & Time</th>
                                <th>Type</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAppointments.map((apt) => (
                                <tr key={apt.id}>
                                    <td className="font-medium">{apt.id}</td>
                                    <td>
                                        <div className="patient-cell">
                                            <div className="patient-avatar">{apt.patient.charAt(0)}</div>
                                            <div className="patient-info">
                                                <span className="patient-name">{apt.patient}</span>
                                                <span className="patient-email">{apt.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{apt.doctor}</td>
                                    <td>{apt.department}</td>
                                    <td>
                                        <div className="datetime-cell">
                                            <span>{apt.date}</span>
                                            <span className="time">{apt.time}</span>
                                        </div>
                                    </td>
                                    <td>{apt.type}</td>
                                    <td><span className={`badge ${getStatusClass(apt.status)}`}>{apt.status}</span></td>
                                    <td>
                                        <div className="action-buttons">
                                            <button className="btn-icon" title="View"><Eye size={16} /></button>
                                            <button className="btn-icon" title="Edit"><Edit size={16} /></button>
                                            <button className="btn-icon danger" title="Delete"><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>New Appointment</h3>
                            <button className="btn-icon" onClick={() => setShowModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Patient Name</label>
                                    <input type="text" className="form-input" placeholder="Enter patient name" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email</label>
                                    <input type="email" className="form-input" placeholder="Enter email" />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Phone</label>
                                    <input type="tel" className="form-input" placeholder="Enter phone" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Department</label>
                                    <select className="form-select">
                                        <option value="">Select department</option>
                                        <option value="cardiology">Cardiology</option>
                                        <option value="neurology">Neurology</option>
                                        <option value="orthopedics">Orthopedics</option>
                                        <option value="pediatrics">Pediatrics</option>
                                        <option value="dermatology">Dermatology</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Doctor</label>
                                    <select className="form-select">
                                        <option value="">Select doctor</option>
                                        <option value="dr-sarah">Dr. Sarah Johnson</option>
                                        <option value="dr-michael">Dr. Michael Chen</option>
                                        <option value="dr-amanda">Dr. Amanda Rodriguez</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Appointment Type</label>
                                    <select className="form-select">
                                        <option value="consultation">Consultation</option>
                                        <option value="follow-up">Follow-up</option>
                                        <option value="check-up">Check-up</option>
                                        <option value="emergency">Emergency</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Date</label>
                                    <input type="date" className="form-input" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Time</label>
                                    <select className="form-select">
                                        <option value="">Select time slot</option>
                                        <option value="9:00">9:00 AM</option>
                                        <option value="9:30">9:30 AM</option>
                                        <option value="10:00">10:00 AM</option>
                                        <option value="10:30">10:30 AM</option>
                                        <option value="11:00">11:00 AM</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Notes</label>
                                <textarea className="form-textarea" rows="3" placeholder="Additional notes..."></textarea>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="btn btn-primary">Create Appointment</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Appointments;
