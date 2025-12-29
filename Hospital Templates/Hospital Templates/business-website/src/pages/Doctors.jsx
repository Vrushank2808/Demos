import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, Users, Clock, Award, ArrowRight, Filter } from 'lucide-react';
import './Doctors.css';

const Doctors = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('all');

    const doctors = [
        { name: 'Dr. Sarah Johnson', specialty: 'Cardiology', subspecialty: 'Interventional Cardiology', experience: 15, patients: 1250, rating: 4.9, education: 'MD, DM Cardiology - Harvard Medical School' },
        { name: 'Dr. Michael Chen', specialty: 'Neurology', subspecialty: 'Neurological Surgery', experience: 12, patients: 980, rating: 4.8, education: 'MD, MS Neurosurgery - Johns Hopkins' },
        { name: 'Dr. Amanda Rodriguez', specialty: 'Orthopedics', subspecialty: 'Sports Medicine', experience: 10, patients: 1456, rating: 4.9, education: 'MD, MS Orthopedics - Stanford' },
        { name: 'Dr. James Thompson', specialty: 'Pediatrics', subspecialty: 'Pediatric Critical Care', experience: 18, patients: 2100, rating: 4.9, education: 'MD, DCH - Yale School of Medicine' },
        { name: 'Dr. Emily Davis', specialty: 'Cardiology', subspecialty: 'Electrophysiology', experience: 8, patients: 780, rating: 4.6, education: 'MD, DM Cardiology - Columbia' },
        { name: 'Dr. Robert Wilson', specialty: 'Dermatology', subspecialty: 'Cosmetic Dermatology', experience: 14, patients: 1680, rating: 4.8, education: 'MD, DVD - NYU Medical School' },
        { name: 'Dr. Lisa Martinez', specialty: 'Emergency', subspecialty: 'Emergency Medicine', experience: 9, patients: 3200, rating: 4.7, education: 'MD, FACEP - UCLA' },
        { name: 'Dr. David Kim', specialty: 'Neurology', subspecialty: 'Stroke Specialist', experience: 11, patients: 920, rating: 4.9, education: 'MD, DM Neurology - UCSF' },
        { name: 'Dr. Jennifer White', specialty: 'Pediatrics', subspecialty: 'Neonatology', experience: 13, patients: 1850, rating: 4.8, education: 'MD, DCH - Penn Medicine' },
        { name: 'Dr. Thomas Brown', specialty: 'Orthopedics', subspecialty: 'Joint Replacement', experience: 20, patients: 2400, rating: 4.9, education: 'MD, MS Orthopedics - Mayo Clinic' },
        { name: 'Dr. Maria Garcia', specialty: 'General Medicine', subspecialty: 'Internal Medicine', experience: 16, patients: 3100, rating: 4.7, education: 'MD, FACP - Mount Sinai' },
        { name: 'Dr. William Lee', specialty: 'Emergency', subspecialty: 'Trauma Surgery', experience: 14, patients: 2800, rating: 4.8, education: 'MD, FACS - Northwestern' },
    ];

    const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Dermatology', 'Emergency', 'General Medicine'];

    const filteredDoctors = doctors.filter(doctor => {
        const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.subspecialty.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDepartment = selectedDepartment === 'all' || doctor.specialty === selectedDepartment;
        return matchesSearch && matchesDepartment;
    });

    return (
        <div className="doctors-page">
            {/* Page Header */}
            <section className="page-hero">
                <div className="container">
                    <div className="page-hero-content">
                        <span className="section-tag">Our Team</span>
                        <h1>Meet Our Expert Doctors</h1>
                        <p>
                            Our team of highly qualified and experienced physicians are dedicated to
                            providing exceptional care with compassion and expertise.
                        </p>
                    </div>
                </div>
            </section>

            {/* Filters */}
            <section className="section-sm bg-light">
                <div className="container">
                    <div className="filters-bar">
                        <div className="search-filter">
                            <Search size={20} />
                            <input
                                type="text"
                                placeholder="Search doctors by name or specialty..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="department-filter">
                            <Filter size={18} />
                            <select
                                value={selectedDepartment}
                                onChange={(e) => setSelectedDepartment(e.target.value)}
                            >
                                <option value="all">All Departments</option>
                                {departments.map(dept => (
                                    <option key={dept} value={dept}>{dept}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </section>

            {/* Doctors Grid */}
            <section className="section">
                <div className="container">
                    <div className="doctors-grid">
                        {filteredDoctors.map((doctor, index) => (
                            <div className="doctor-card" key={index}>
                                <div className="doctor-header">
                                    <div className="doctor-avatar">
                                        {doctor.name.split(' ').slice(1).map(n => n[0]).join('')}
                                    </div>
                                    <div className="doctor-rating">
                                        <Star size={14} fill="#f59e0b" color="#f59e0b" />
                                        <span>{doctor.rating}</span>
                                    </div>
                                </div>
                                <div className="doctor-body">
                                    <h3>{doctor.name}</h3>
                                    <span className="doctor-specialty">{doctor.specialty}</span>
                                    <p className="doctor-subspecialty">{doctor.subspecialty}</p>
                                    <div className="doctor-stats">
                                        <div className="stat">
                                            <Clock size={14} />
                                            <span>{doctor.experience} yrs exp</span>
                                        </div>
                                        <div className="stat">
                                            <Users size={14} />
                                            <span>{doctor.patients.toLocaleString()} patients</span>
                                        </div>
                                    </div>
                                    <p className="doctor-education">{doctor.education}</p>
                                </div>
                                <div className="doctor-footer">
                                    <Link to="/appointment" className="btn btn-primary">
                                        Book Appointment
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredDoctors.length === 0 && (
                        <div className="no-results">
                            <p>No doctors found matching your search criteria.</p>
                            <button
                                className="btn btn-outline"
                                onClick={() => { setSearchTerm(''); setSelectedDepartment('all'); }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Join Team CTA */}
            <section className="section bg-light">
                <div className="container">
                    <div className="join-team">
                        <div className="join-content">
                            <span className="section-tag">Careers</span>
                            <h2>Join Our Medical Team</h2>
                            <p>
                                We're always looking for talented and compassionate healthcare professionals
                                to join our team and help us deliver exceptional patient care.
                            </p>
                            <a href="#" className="btn btn-primary btn-lg">
                                View Open Positions
                                <ArrowRight size={18} />
                            </a>
                        </div>
                        <div className="join-image">
                            <div className="join-placeholder">
                                <Award size={60} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Doctors;
