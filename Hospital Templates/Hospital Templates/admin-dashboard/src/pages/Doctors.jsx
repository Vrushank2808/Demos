import { useState } from 'react';
import { Search, Filter, Plus, Eye, Edit, Trash2, Calendar, Clock, Star, X, Award, Users } from 'lucide-react';
import './Doctors.css';

const Doctors = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterDepartment, setFilterDepartment] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);

    const doctors = [
        { id: 'DOC001', name: 'Dr. Sarah Johnson', email: 'sarah.j@hospital.com', phone: '+1 234 567 890', department: 'Cardiology', specialization: 'Interventional Cardiology', experience: 15, qualification: 'MD, DM Cardiology', patients: 1250, rating: 4.9, schedule: 'Mon-Fri 9AM-5PM', status: 'Available', image: null },
        { id: 'DOC002', name: 'Dr. Michael Chen', email: 'michael.c@hospital.com', phone: '+1 234 567 891', department: 'Neurology', specialization: 'Neurological Surgery', experience: 12, qualification: 'MD, MS Neurosurgery', patients: 980, rating: 4.8, schedule: 'Mon-Thu 10AM-6PM', status: 'Available', image: null },
        { id: 'DOC003', name: 'Dr. Amanda Rodriguez', email: 'amanda.r@hospital.com', phone: '+1 234 567 892', department: 'Orthopedics', specialization: 'Sports Medicine', experience: 10, qualification: 'MD, MS Orthopedics', patients: 1456, rating: 4.7, schedule: 'Tue-Sat 8AM-4PM', status: 'On Leave', image: null },
        { id: 'DOC004', name: 'Dr. James Thompson', email: 'james.t@hospital.com', phone: '+1 234 567 893', department: 'Pediatrics', specialization: 'Pediatric Critical Care', experience: 18, qualification: 'MD, DCH', patients: 2100, rating: 4.9, schedule: 'Mon-Fri 8AM-3PM', status: 'Available', image: null },
        { id: 'DOC005', name: 'Dr. Emily Davis', email: 'emily.d@hospital.com', phone: '+1 234 567 894', department: 'Cardiology', specialization: 'Electrophysiology', experience: 8, qualification: 'MD, DM Cardiology', patients: 780, rating: 4.6, schedule: 'Wed-Sun 9AM-5PM', status: 'Available', image: null },
        { id: 'DOC006', name: 'Dr. Robert Wilson', email: 'robert.w@hospital.com', phone: '+1 234 567 895', department: 'Dermatology', specialization: 'Cosmetic Dermatology', experience: 14, qualification: 'MD, DVD', patients: 1680, rating: 4.8, schedule: 'Mon-Fri 10AM-6PM', status: 'Busy', image: null },
        { id: 'DOC007', name: 'Dr. Lisa Martinez', email: 'lisa.m@hospital.com', phone: '+1 234 567 896', department: 'Emergency', specialization: 'Emergency Medicine', experience: 9, qualification: 'MD, FACEP', patients: 3200, rating: 4.7, schedule: 'Rotating Shifts', status: 'Available', image: null },
        { id: 'DOC008', name: 'Dr. David Kim', email: 'david.k@hospital.com', phone: '+1 234 567 897', department: 'Neurology', specialization: 'Stroke Specialist', experience: 11, qualification: 'MD, DM Neurology', patients: 920, rating: 4.9, schedule: 'Mon-Fri 9AM-5PM', status: 'Available', image: null }
    ];

    const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Dermatology', 'Emergency'];

    const getStatusClass = (status) => {
        switch (status.toLowerCase()) {
            case 'available': return 'badge-success';
            case 'busy': return 'badge-warning';
            case 'on leave': return 'badge-secondary';
            default: return '';
        }
    };

    const getDepartmentColor = (dept) => {
        const colors = {
            'Cardiology': '#dc2626',
            'Neurology': '#7c3aed',
            'Orthopedics': '#059669',
            'Pediatrics': '#f59e0b',
            'Dermatology': '#ec4899',
            'Emergency': '#0284c7'
        };
        return colors[dept] || '#6b7280';
    };

    const filteredDoctors = doctors.filter(doctor => {
        const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterDepartment === 'all' || doctor.department === filterDepartment;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="doctors-page">
            <header className="page-header">
                <div>
                    <h1>Doctors</h1>
                    <p>Manage doctor profiles and schedules</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={18} />
                    Add Doctor
                </button>
            </header>

            {/* Stats */}
            <div className="doctors-stats">
                <div className="stat-box">
                    <div className="stat-box-icon blue"><Users size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">48</span>
                        <span className="stat-box-label">Total Doctors</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon green"><Clock size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">36</span>
                        <span className="stat-box-label">Available Today</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon yellow"><Calendar size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">8</span>
                        <span className="stat-box-label">On Leave</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon purple"><Award size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">4.8</span>
                        <span className="stat-box-label">Avg. Rating</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="filters-bar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search doctors..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="filter-group">
                    <Filter size={18} />
                    <select value={filterDepartment} onChange={(e) => setFilterDepartment(e.target.value)}>
                        <option value="all">All Departments</option>
                        {departments.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Doctor Cards Grid */}
            <div className="doctors-grid">
                {filteredDoctors.map((doctor) => (
                    <div className="doctor-card" key={doctor.id}>
                        <div className="doctor-card-header">
                            <div className="doctor-avatar">
                                {doctor.name.split(' ').slice(1).map(n => n[0]).join('')}
                            </div>
                            <span className={`status-dot ${doctor.status.toLowerCase().replace(' ', '-')}`}></span>
                        </div>
                        <div className="doctor-card-body">
                            <h3>{doctor.name}</h3>
                            <span className="doctor-specialization">{doctor.specialization}</span>
                            <span className="doctor-department" style={{ backgroundColor: `${getDepartmentColor(doctor.department)}20`, color: getDepartmentColor(doctor.department) }}>
                                {doctor.department}
                            </span>
                            <div className="doctor-stats">
                                <div className="doc-stat">
                                    <Users size={14} />
                                    <span>{doctor.patients.toLocaleString()}</span>
                                </div>
                                <div className="doc-stat">
                                    <Clock size={14} />
                                    <span>{doctor.experience} yrs</span>
                                </div>
                                <div className="doc-stat rating">
                                    <Star size={14} fill="#f59e0b" />
                                    <span>{doctor.rating}</span>
                                </div>
                            </div>
                        </div>
                        <div className="doctor-card-footer">
                            <button className="btn btn-primary btn-sm" onClick={() => setSelectedDoctor(doctor)}>
                                <Eye size={14} /> View Profile
                            </button>
                            <button className="btn btn-outline btn-sm"><Edit size={14} /></button>
                            <button className="btn btn-outline btn-sm danger"><Trash2 size={14} /></button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Doctor Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal modal-lg" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Add New Doctor</h3>
                            <button className="btn-icon" onClick={() => setShowModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Full Name</label>
                                    <input type="text" className="form-input" placeholder="Dr. John Doe" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email</label>
                                    <input type="email" className="form-input" placeholder="doctor@hospital.com" />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Phone</label>
                                    <input type="tel" className="form-input" placeholder="+1 234 567 890" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Department</label>
                                    <select className="form-select">
                                        <option value="">Select department</option>
                                        {departments.map(dept => (
                                            <option key={dept} value={dept}>{dept}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Specialization</label>
                                    <input type="text" className="form-input" placeholder="e.g., Interventional Cardiology" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Experience (Years)</label>
                                    <input type="number" className="form-input" placeholder="10" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Qualification</label>
                                <input type="text" className="form-input" placeholder="MD, DM Cardiology" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Schedule</label>
                                <input type="text" className="form-input" placeholder="Mon-Fri 9AM-5PM" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Bio</label>
                                <textarea className="form-textarea" rows="3" placeholder="Brief description about the doctor..."></textarea>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="btn btn-primary">Add Doctor</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Doctor Profile Modal */}
            {selectedDoctor && (
                <div className="modal-overlay" onClick={() => setSelectedDoctor(null)}>
                    <div className="modal modal-lg doctor-profile-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Doctor Profile</h3>
                            <button className="btn-icon" onClick={() => setSelectedDoctor(null)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="doctor-profile-header">
                                <div className="doctor-avatar-xl">
                                    {selectedDoctor.name.split(' ').slice(1).map(n => n[0]).join('')}
                                </div>
                                <div className="doctor-profile-info">
                                    <h2>{selectedDoctor.name}</h2>
                                    <span className="specialization">{selectedDoctor.specialization}</span>
                                    <div className="profile-badges">
                                        <span className="dept-badge" style={{ backgroundColor: `${getDepartmentColor(selectedDoctor.department)}20`, color: getDepartmentColor(selectedDoctor.department) }}>
                                            {selectedDoctor.department}
                                        </span>
                                        <span className={`badge ${getStatusClass(selectedDoctor.status)}`}>
                                            {selectedDoctor.status}
                                        </span>
                                    </div>
                                    <div className="profile-rating">
                                        <Star size={16} fill="#f59e0b" color="#f59e0b" />
                                        <span>{selectedDoctor.rating} Rating</span>
                                    </div>
                                </div>
                            </div>
                            <div className="profile-stats">
                                <div className="profile-stat">
                                    <span className="profile-stat-value">{selectedDoctor.patients.toLocaleString()}</span>
                                    <span className="profile-stat-label">Patients Treated</span>
                                </div>
                                <div className="profile-stat">
                                    <span className="profile-stat-value">{selectedDoctor.experience}</span>
                                    <span className="profile-stat-label">Years Experience</span>
                                </div>
                                <div className="profile-stat">
                                    <span className="profile-stat-value">{selectedDoctor.rating}</span>
                                    <span className="profile-stat-label">Avg. Rating</span>
                                </div>
                            </div>
                            <div className="profile-details">
                                <div className="detail-row">
                                    <span className="detail-label">Qualification</span>
                                    <span className="detail-value">{selectedDoctor.qualification}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Email</span>
                                    <span className="detail-value">{selectedDoctor.email}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Phone</span>
                                    <span className="detail-value">{selectedDoctor.phone}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Schedule</span>
                                    <span className="detail-value">{selectedDoctor.schedule}</span>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-outline">View Schedule</button>
                            <button className="btn btn-primary">Book Appointment</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Doctors;
