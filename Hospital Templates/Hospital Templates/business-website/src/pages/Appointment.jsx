import { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import './Appointment.css';

const Appointment = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        department: '',
        doctor: '',
        appointmentDate: '',
        appointmentTime: '',
        visitType: '',
        symptoms: '',
        insuranceProvider: '',
        policyNumber: '',
        agreeTerms: false
    });
    const [submitted, setSubmitted] = useState(false);

    const departments = [
        'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics',
        'Dermatology', 'Ophthalmology', 'General Medicine', 'Surgery'
    ];

    const doctors = {
        'Cardiology': ['Dr. Sarah Johnson', 'Dr. Michael Chen'],
        'Neurology': ['Dr. Emily Brown', 'Dr. Robert Davis'],
        'Orthopedics': ['Dr. James Wilson', 'Dr. Jennifer Lee'],
        'Pediatrics': ['Dr. Lisa Anderson', 'Dr. David Martinez'],
        'Dermatology': ['Dr. Michelle Taylor', 'Dr. Kevin White'],
        'Ophthalmology': ['Dr. Amanda Clark', 'Dr. Christopher Hall'],
        'General Medicine': ['Dr. Patricia Lewis', 'Dr. Daniel Young'],
        'Surgery': ['Dr. Karen Robinson', 'Dr. Thomas King']
    };

    const timeSlots = [
        '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
        '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
            ...(name === 'department' ? { doctor: '' } : {})
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="appointment-page">
                <section className="page-hero">
                    <div className="container">
                        <div className="page-hero-content">
                            <span className="section-tag">Appointment</span>
                            <h1>Book Appointment</h1>
                        </div>
                    </div>
                </section>

                <section className="section">
                    <div className="container">
                        <div className="success-card">
                            <div className="success-icon">
                                <CheckCircle size={60} />
                            </div>
                            <h2>Appointment Request Submitted!</h2>
                            <p>Thank you for booking with us. We've received your appointment request and will confirm via email shortly.</p>
                            <div className="success-details">
                                <p><strong>Department:</strong> {formData.department}</p>
                                <p><strong>Doctor:</strong> {formData.doctor}</p>
                                <p><strong>Date:</strong> {formData.appointmentDate}</p>
                                <p><strong>Time:</strong> {formData.appointmentTime}</p>
                            </div>
                            <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
                                Book Another Appointment
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        );
    }

    return (
        <div className="appointment-page">
            {/* Page Header */}
            <section className="page-hero">
                <div className="container">
                    <div className="page-hero-content">
                        <span className="section-tag">Appointment</span>
                        <h1>Book an Appointment</h1>
                        <p>
                            Schedule your visit with our expert medical professionals.
                            We're committed to providing you with quality healthcare.
                        </p>
                    </div>
                </div>
            </section>

            {/* Appointment Form */}
            <section className="section">
                <div className="container">
                    <div className="appointment-grid">
                        {/* Form */}
                        <div className="appointment-form-wrapper">
                            <form onSubmit={handleSubmit} className="appointment-form">
                                {/* Personal Information */}
                                <div className="form-section">
                                    <div className="form-section-header">
                                        <User size={20} />
                                        <h3>Personal Information</h3>
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>Full Name *</label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                placeholder="Enter your full name"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Email Address *</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="Enter your email"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Phone Number *</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="+1 234 567 890"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Date of Birth *</label>
                                            <input
                                                type="date"
                                                name="dateOfBirth"
                                                value={formData.dateOfBirth}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Gender *</label>
                                            <select
                                                name="gender"
                                                value={formData.gender}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select gender</option>
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                                <option value="other">Other</option>
                                                <option value="prefer-not">Prefer not to say</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* Appointment Details */}
                                <div className="form-section">
                                    <div className="form-section-header">
                                        <Calendar size={20} />
                                        <h3>Appointment Details</h3>
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>Department *</label>
                                            <select
                                                name="department"
                                                value={formData.department}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select department</option>
                                                {departments.map((dept) => (
                                                    <option key={dept} value={dept}>{dept}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label>Doctor *</label>
                                            <select
                                                name="doctor"
                                                value={formData.doctor}
                                                onChange={handleChange}
                                                disabled={!formData.department}
                                                required
                                            >
                                                <option value="">
                                                    {formData.department ? 'Select doctor' : 'Select department first'}
                                                </option>
                                                {formData.department && doctors[formData.department]?.map((doc) => (
                                                    <option key={doc} value={doc}>{doc}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label>Preferred Date *</label>
                                            <input
                                                type="date"
                                                name="appointmentDate"
                                                value={formData.appointmentDate}
                                                onChange={handleChange}
                                                min={new Date().toISOString().split('T')[0]}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Preferred Time *</label>
                                            <select
                                                name="appointmentTime"
                                                value={formData.appointmentTime}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select time slot</option>
                                                {timeSlots.map((slot) => (
                                                    <option key={slot} value={slot}>{slot}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label>Visit Type *</label>
                                            <select
                                                name="visitType"
                                                value={formData.visitType}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select visit type</option>
                                                <option value="new">New Patient Visit</option>
                                                <option value="followup">Follow-up Visit</option>
                                                <option value="consultation">Consultation</option>
                                                <option value="checkup">Regular Checkup</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* Medical Information */}
                                <div className="form-section">
                                    <div className="form-section-header">
                                        <FileText size={20} />
                                        <h3>Medical Information</h3>
                                    </div>
                                    <div className="form-group">
                                        <label>Symptoms / Reason for Visit</label>
                                        <textarea
                                            name="symptoms"
                                            rows="4"
                                            value={formData.symptoms}
                                            onChange={handleChange}
                                            placeholder="Please describe your symptoms or reason for this appointment..."
                                        ></textarea>
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>Insurance Provider</label>
                                            <input
                                                type="text"
                                                name="insuranceProvider"
                                                value={formData.insuranceProvider}
                                                onChange={handleChange}
                                                placeholder="Enter insurance provider"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Policy Number</label>
                                            <input
                                                type="text"
                                                name="policyNumber"
                                                value={formData.policyNumber}
                                                onChange={handleChange}
                                                placeholder="Enter policy number"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Terms & Submit */}
                                <div className="form-footer">
                                    <label className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            name="agreeTerms"
                                            checked={formData.agreeTerms}
                                            onChange={handleChange}
                                            required
                                        />
                                        <span>I agree to the terms and conditions and consent to the collection of my medical information for appointment purposes.</span>
                                    </label>
                                    <button type="submit" className="btn btn-primary btn-lg">
                                        <Calendar size={20} />
                                        Book Appointment
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Sidebar */}
                        <div className="appointment-sidebar">
                            <div className="info-card">
                                <h3>Before Your Visit</h3>
                                <ul>
                                    <li>Bring your ID and insurance card</li>
                                    <li>Arrive 15 minutes early</li>
                                    <li>Bring list of current medications</li>
                                    <li>Prepare questions for your doctor</li>
                                    <li>Bring any relevant medical records</li>
                                </ul>
                            </div>

                            <div className="info-card">
                                <h3>Working Hours</h3>
                                <div className="hours-list">
                                    <div className="hours-item">
                                        <span>Monday - Friday</span>
                                        <span>8:00 AM - 8:00 PM</span>
                                    </div>
                                    <div className="hours-item">
                                        <span>Saturday</span>
                                        <span>9:00 AM - 5:00 PM</span>
                                    </div>
                                    <div className="hours-item">
                                        <span>Sunday</span>
                                        <span>10:00 AM - 4:00 PM</span>
                                    </div>
                                </div>
                            </div>

                            <div className="info-card highlight">
                                <AlertCircle size={24} />
                                <h3>Need Urgent Care?</h3>
                                <p>For emergencies, please call our 24/7 hotline or visit our Emergency Department.</p>
                                <a href="tel:+18009999999" className="btn btn-white">
                                    <Phone size={18} />
                                    Call: +1 800 999 9999
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Appointment;
