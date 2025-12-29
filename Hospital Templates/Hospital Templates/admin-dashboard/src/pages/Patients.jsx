import { useState } from 'react';
import { Search, Filter, Plus, Eye, Edit, Trash2, Phone, Mail, Calendar, User, X, FileText, Activity } from 'lucide-react';
import './Patients.css';

const Patients = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState(null);

    const patients = [
        { id: 'PAT001', name: 'John Smith', email: 'john@email.com', phone: '+1 234 567 890', age: 45, gender: 'Male', bloodType: 'A+', address: '123 Main St, New York', lastVisit: '2024-12-20', totalVisits: 12, status: 'Active' },
        { id: 'PAT002', name: 'Emily Davis', email: 'emily@email.com', phone: '+1 234 567 891', age: 32, gender: 'Female', bloodType: 'B+', address: '456 Oak Ave, Boston', lastVisit: '2024-12-18', totalVisits: 8, status: 'Active' },
        { id: 'PAT003', name: 'Robert Wilson', email: 'robert@email.com', phone: '+1 234 567 892', age: 58, gender: 'Male', bloodType: 'O-', address: '789 Pine Rd, Chicago', lastVisit: '2024-12-15', totalVisits: 24, status: 'Active' },
        { id: 'PAT004', name: 'Lisa Anderson', email: 'lisa@email.com', phone: '+1 234 567 893', age: 28, gender: 'Female', bloodType: 'AB+', address: '321 Elm St, Seattle', lastVisit: '2024-12-10', totalVisits: 5, status: 'Inactive' },
        { id: 'PAT005', name: 'Michael Brown', email: 'michael@email.com', phone: '+1 234 567 894', age: 67, gender: 'Male', bloodType: 'A-', address: '654 Cedar Ln, Miami', lastVisit: '2024-12-22', totalVisits: 35, status: 'Active' },
        { id: 'PAT006', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+1 234 567 895', age: 41, gender: 'Female', bloodType: 'B-', address: '987 Maple Dr, Austin', lastVisit: '2024-11-28', totalVisits: 18, status: 'Inactive' },
        { id: 'PAT007', name: 'David Kim', email: 'david@email.com', phone: '+1 234 567 896', age: 53, gender: 'Male', bloodType: 'O+', address: '147 Birch Way, Denver', lastVisit: '2024-12-23', totalVisits: 9, status: 'Active' },
        { id: 'PAT008', name: 'Jennifer White', email: 'jennifer@email.com', phone: '+1 234 567 897', age: 36, gender: 'Female', bloodType: 'AB-', address: '258 Willow Ct, Portland', lastVisit: '2024-12-19', totalVisits: 14, status: 'Active' }
    ];

    const filteredPatients = patients.filter(patient => {
        const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            patient.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'all' || patient.status.toLowerCase() === filterStatus.toLowerCase();
        return matchesSearch && matchesFilter;
    });

    const openPatientDetails = (patient) => {
        setSelectedPatient(patient);
    };

    return (
        <div className="patients-page">
            <header className="page-header">
                <div>
                    <h1>Patients</h1>
                    <p>Manage patient records and information</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={18} />
                    Add Patient
                </button>
            </header>

            {/* Stats */}
            <div className="patients-stats">
                <div className="stat-box">
                    <div className="stat-box-icon blue"><User size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">2,847</span>
                        <span className="stat-box-label">Total Patients</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon green"><Activity size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">2,156</span>
                        <span className="stat-box-label">Active Patients</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon yellow"><Calendar size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">186</span>
                        <span className="stat-box-label">New This Month</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon purple"><FileText size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">12,459</span>
                        <span className="stat-box-label">Total Records</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="filters-bar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search patients..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="filter-group">
                    <Filter size={18} />
                    <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                </div>
            </div>

            {/* Patient Grid */}
            <div className="patients-grid">
                {filteredPatients.map((patient) => (
                    <div className="patient-card" key={patient.id}>
                        <div className="patient-card-header">
                            <div className="patient-avatar-lg">
                                {patient.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="patient-header-info">
                                <h3>{patient.name}</h3>
                                <span className="patient-id">{patient.id}</span>
                                <span className={`badge ${patient.status === 'Active' ? 'badge-success' : 'badge-secondary'}`}>
                                    {patient.status}
                                </span>
                            </div>
                        </div>
                        <div className="patient-card-body">
                            <div className="patient-detail">
                                <Mail size={14} />
                                <span>{patient.email}</span>
                            </div>
                            <div className="patient-detail">
                                <Phone size={14} />
                                <span>{patient.phone}</span>
                            </div>
                            <div className="patient-meta">
                                <div className="meta-item">
                                    <span className="meta-label">Age</span>
                                    <span className="meta-value">{patient.age} yrs</span>
                                </div>
                                <div className="meta-item">
                                    <span className="meta-label">Blood</span>
                                    <span className="meta-value blood">{patient.bloodType}</span>
                                </div>
                                <div className="meta-item">
                                    <span className="meta-label">Visits</span>
                                    <span className="meta-value">{patient.totalVisits}</span>
                                </div>
                            </div>
                        </div>
                        <div className="patient-card-footer">
                            <button className="btn btn-outline btn-sm" onClick={() => openPatientDetails(patient)}>
                                <Eye size={14} /> View
                            </button>
                            <button className="btn btn-outline btn-sm"><Edit size={14} /> Edit</button>
                            <button className="btn btn-outline btn-sm danger"><Trash2 size={14} /></button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Patient Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Add New Patient</h3>
                            <button className="btn-icon" onClick={() => setShowModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Full Name</label>
                                    <input type="text" className="form-input" placeholder="Enter full name" />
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
                                    <label className="form-label">Date of Birth</label>
                                    <input type="date" className="form-input" />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Gender</label>
                                    <select className="form-select">
                                        <option value="">Select gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Blood Type</label>
                                    <select className="form-select">
                                        <option value="">Select blood type</option>
                                        <option value="A+">A+</option>
                                        <option value="A-">A-</option>
                                        <option value="B+">B+</option>
                                        <option value="B-">B-</option>
                                        <option value="O+">O+</option>
                                        <option value="O-">O-</option>
                                        <option value="AB+">AB+</option>
                                        <option value="AB-">AB-</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Address</label>
                                <textarea className="form-textarea" rows="2" placeholder="Enter address"></textarea>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Medical History (Optional)</label>
                                <textarea className="form-textarea" rows="3" placeholder="Any known conditions, allergies, etc."></textarea>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="btn btn-primary">Add Patient</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Patient Details Modal */}
            {selectedPatient && (
                <div className="modal-overlay" onClick={() => setSelectedPatient(null)}>
                    <div className="modal patient-details-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Patient Details</h3>
                            <button className="btn-icon" onClick={() => setSelectedPatient(null)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="patient-profile">
                                <div className="patient-avatar-xl">
                                    {selectedPatient.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="patient-profile-info">
                                    <h2>{selectedPatient.name}</h2>
                                    <span className="patient-id">{selectedPatient.id}</span>
                                    <span className={`badge ${selectedPatient.status === 'Active' ? 'badge-success' : 'badge-secondary'}`}>
                                        {selectedPatient.status}
                                    </span>
                                </div>
                            </div>
                            <div className="details-grid">
                                <div className="detail-item">
                                    <span className="detail-label">Email</span>
                                    <span className="detail-value">{selectedPatient.email}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Phone</span>
                                    <span className="detail-value">{selectedPatient.phone}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Age</span>
                                    <span className="detail-value">{selectedPatient.age} years</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Gender</span>
                                    <span className="detail-value">{selectedPatient.gender}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Blood Type</span>
                                    <span className="detail-value blood-badge">{selectedPatient.bloodType}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Total Visits</span>
                                    <span className="detail-value">{selectedPatient.totalVisits}</span>
                                </div>
                                <div className="detail-item full">
                                    <span className="detail-label">Address</span>
                                    <span className="detail-value">{selectedPatient.address}</span>
                                </div>
                                <div className="detail-item full">
                                    <span className="detail-label">Last Visit</span>
                                    <span className="detail-value">{selectedPatient.lastVisit}</span>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-outline">View Medical Records</button>
                            <button className="btn btn-primary">Book Appointment</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Patients;
