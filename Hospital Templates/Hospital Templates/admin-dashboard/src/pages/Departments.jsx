import { useState } from 'react';
import { Search, Plus, Eye, Edit, Trash2, Users, X, Stethoscope, Activity, Building2 } from 'lucide-react';
import './Departments.css';

const Departments = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedDepartment, setSelectedDepartment] = useState(null);

    const departments = [
        {
            id: 'DEPT001',
            name: 'Cardiology',
            head: 'Dr. Sarah Johnson',
            doctors: 8,
            nurses: 15,
            patients: 156,
            beds: 50,
            occupied: 42,
            description: 'Specialized in diagnosis and treatment of heart and cardiovascular diseases.',
            services: ['Heart Surgery', 'Angioplasty', 'ECG', 'Cardiac Rehabilitation'],
            icon: '❤️',
            color: '#dc2626'
        },
        {
            id: 'DEPT002',
            name: 'Neurology',
            head: 'Dr. Michael Chen',
            doctors: 6,
            nurses: 12,
            patients: 98,
            beds: 35,
            occupied: 28,
            description: 'Expert care for brain, spine, and nervous system disorders.',
            services: ['Brain Surgery', 'Spine Treatment', 'EEG', 'Stroke Care'],
            icon: '🧠',
            color: '#7c3aed'
        },
        {
            id: 'DEPT003',
            name: 'Orthopedics',
            head: 'Dr. Amanda Rodriguez',
            doctors: 7,
            nurses: 14,
            patients: 187,
            beds: 45,
            occupied: 38,
            description: 'Comprehensive care for bones, joints, muscles, and ligaments.',
            services: ['Joint Replacement', 'Fracture Care', 'Sports Medicine', 'Physical Therapy'],
            icon: '🦴',
            color: '#059669'
        },
        {
            id: 'DEPT004',
            name: 'Pediatrics',
            head: 'Dr. James Thompson',
            doctors: 10,
            nurses: 20,
            patients: 234,
            beds: 60,
            occupied: 45,
            description: 'Complete healthcare services for infants, children, and adolescents.',
            services: ['Vaccinations', 'Developmental Care', 'Pediatric Surgery', 'Neonatal Care'],
            icon: '👶',
            color: '#f59e0b'
        },
        {
            id: 'DEPT005',
            name: 'Dermatology',
            head: 'Dr. Robert Wilson',
            doctors: 4,
            nurses: 8,
            patients: 112,
            beds: 15,
            occupied: 10,
            description: 'Advanced treatments for skin, hair, and nail conditions.',
            services: ['Skin Cancer Treatment', 'Cosmetic Procedures', 'Laser Therapy', 'Allergy Testing'],
            icon: '🩺',
            color: '#ec4899'
        },
        {
            id: 'DEPT006',
            name: 'Emergency',
            head: 'Dr. Lisa Martinez',
            doctors: 12,
            nurses: 25,
            patients: 89,
            beds: 30,
            occupied: 22,
            description: '24/7 emergency care for critical and urgent medical conditions.',
            services: ['Trauma Care', 'Critical Care', 'Emergency Surgery', 'Ambulance Services'],
            icon: '🚑',
            color: '#0284c7'
        }
    ];

    const filteredDepartments = departments.filter(dept =>
        dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.head.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalStats = {
        departments: departments.length,
        doctors: departments.reduce((acc, d) => acc + d.doctors, 0),
        beds: departments.reduce((acc, d) => acc + d.beds, 0),
        occupancy: Math.round((departments.reduce((acc, d) => acc + d.occupied, 0) / departments.reduce((acc, d) => acc + d.beds, 0)) * 100)
    };

    return (
        <div className="departments-page">
            <header className="page-header">
                <div>
                    <h1>Departments</h1>
                    <p>Manage hospital departments and services</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={18} />
                    Add Department
                </button>
            </header>

            {/* Stats */}
            <div className="departments-stats">
                <div className="stat-box">
                    <div className="stat-box-icon blue"><Building2 size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">{totalStats.departments}</span>
                        <span className="stat-box-label">Departments</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon green"><Stethoscope size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">{totalStats.doctors}</span>
                        <span className="stat-box-label">Total Doctors</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon yellow"><Users size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">{totalStats.beds}</span>
                        <span className="stat-box-label">Total Beds</span>
                    </div>
                </div>
                <div className="stat-box">
                    <div className="stat-box-icon purple"><Activity size={20} /></div>
                    <div className="stat-box-info">
                        <span className="stat-box-value">{totalStats.occupancy}%</span>
                        <span className="stat-box-label">Bed Occupancy</span>
                    </div>
                </div>
            </div>

            {/* Search */}
            <div className="filters-bar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search departments..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Department Cards */}
            <div className="departments-grid">
                {filteredDepartments.map((dept) => (
                    <div className="department-card" key={dept.id}>
                        <div className="department-card-header" style={{ backgroundColor: `${dept.color}15` }}>
                            <div className="department-icon" style={{ backgroundColor: dept.color }}>
                                <span>{dept.icon}</span>
                            </div>
                            <div className="department-header-info">
                                <h3>{dept.name}</h3>
                                <span className="department-head">Head: {dept.head}</span>
                            </div>
                            <div className="department-actions">
                                <button className="btn-icon" onClick={() => setSelectedDepartment(dept)}><Eye size={16} /></button>
                                <button className="btn-icon"><Edit size={16} /></button>
                                <button className="btn-icon danger"><Trash2 size={16} /></button>
                            </div>
                        </div>
                        <div className="department-card-body">
                            <p className="department-description">{dept.description}</p>
                            <div className="department-metrics">
                                <div className="metric">
                                    <span className="metric-value">{dept.doctors}</span>
                                    <span className="metric-label">Doctors</span>
                                </div>
                                <div className="metric">
                                    <span className="metric-value">{dept.nurses}</span>
                                    <span className="metric-label">Nurses</span>
                                </div>
                                <div className="metric">
                                    <span className="metric-value">{dept.patients}</span>
                                    <span className="metric-label">Patients</span>
                                </div>
                            </div>
                            <div className="bed-occupancy">
                                <div className="bed-info">
                                    <span>Bed Occupancy</span>
                                    <span>{dept.occupied}/{dept.beds} beds</span>
                                </div>
                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${(dept.occupied / dept.beds) * 100}%`,
                                            backgroundColor: dept.color
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                        <div className="department-card-footer">
                            <div className="services-tags">
                                {dept.services.slice(0, 3).map((service, idx) => (
                                    <span key={idx} className="service-tag">{service}</span>
                                ))}
                                {dept.services.length > 3 && (
                                    <span className="service-tag more">+{dept.services.length - 3}</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Department Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Add New Department</h3>
                            <button className="btn-icon" onClick={() => setShowModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="form-group">
                                <label className="form-label">Department Name</label>
                                <input type="text" className="form-input" placeholder="e.g., Cardiology" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Department Head</label>
                                <select className="form-select">
                                    <option value="">Select department head</option>
                                    <option value="dr-sarah">Dr. Sarah Johnson</option>
                                    <option value="dr-michael">Dr. Michael Chen</option>
                                    <option value="dr-amanda">Dr. Amanda Rodriguez</option>
                                </select>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Number of Beds</label>
                                    <input type="number" className="form-input" placeholder="50" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Theme Color</label>
                                    <input type="color" className="form-input color-input" defaultValue="#0ea5e9" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea className="form-textarea" rows="3" placeholder="Brief description of the department..."></textarea>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Services (comma separated)</label>
                                <input type="text" className="form-input" placeholder="Service 1, Service 2, Service 3" />
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="btn btn-primary">Add Department</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Department Details Modal */}
            {selectedDepartment && (
                <div className="modal-overlay" onClick={() => setSelectedDepartment(null)}>
                    <div className="modal modal-lg" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header" style={{ backgroundColor: `${selectedDepartment.color}15` }}>
                            <div className="modal-title-group">
                                <span className="dept-icon-lg" style={{ backgroundColor: selectedDepartment.color }}>{selectedDepartment.icon}</span>
                                <div>
                                    <h3>{selectedDepartment.name}</h3>
                                    <span className="modal-subtitle">Head: {selectedDepartment.head}</span>
                                </div>
                            </div>
                            <button className="btn-icon" onClick={() => setSelectedDepartment(null)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <p className="dept-full-description">{selectedDepartment.description}</p>
                            <div className="dept-details-grid">
                                <div className="detail-card">
                                    <Stethoscope size={20} color={selectedDepartment.color} />
                                    <span className="detail-card-value">{selectedDepartment.doctors}</span>
                                    <span className="detail-card-label">Doctors</span>
                                </div>
                                <div className="detail-card">
                                    <Users size={20} color={selectedDepartment.color} />
                                    <span className="detail-card-value">{selectedDepartment.nurses}</span>
                                    <span className="detail-card-label">Nurses</span>
                                </div>
                                <div className="detail-card">
                                    <Activity size={20} color={selectedDepartment.color} />
                                    <span className="detail-card-value">{selectedDepartment.patients}</span>
                                    <span className="detail-card-label">Patients</span>
                                </div>
                                <div className="detail-card">
                                    <Building2 size={20} color={selectedDepartment.color} />
                                    <span className="detail-card-value">{selectedDepartment.occupied}/{selectedDepartment.beds}</span>
                                    <span className="detail-card-label">Beds Occupied</span>
                                </div>
                            </div>
                            <div className="services-section">
                                <h4>Services Offered</h4>
                                <div className="services-list">
                                    {selectedDepartment.services.map((service, idx) => (
                                        <span key={idx} className="service-item" style={{ backgroundColor: `${selectedDepartment.color}15`, color: selectedDepartment.color }}>
                                            {service}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-outline">View All Doctors</button>
                            <button className="btn btn-primary">Edit Department</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Departments;
