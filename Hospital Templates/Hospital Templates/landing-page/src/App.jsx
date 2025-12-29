import { useState, useEffect } from 'react';
import {
    Phone, Mail, MapPin, Clock, Menu, X, Heart, Activity, Brain, Bone, Baby, Eye,
    ChevronRight, Star, CheckCircle, Shield, Users, Award, Calendar, ArrowRight,
    Stethoscope, Ambulance, Quote, Play, ChevronUp
} from 'lucide-react';
import './App.css';

function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', department: '', date: ''
    });
    const [formSubmitted, setFormSubmitted] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
            setShowScrollTop(window.scrollY > 500);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        setFormSubmitted(true);
        setTimeout(() => {
            setFormSubmitted(false);
            setFormData({ name: '', email: '', phone: '', department: '', date: '' });
        }, 3000);
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const departments = [
        { icon: Heart, name: 'Cardiology', desc: 'Expert heart care and treatments', color: '#ef4444' },
        { icon: Brain, name: 'Neurology', desc: 'Advanced brain & nervous system care', color: '#8b5cf6' },
        { icon: Bone, name: 'Orthopedics', desc: 'Bone, joint & muscle treatment', color: '#f59e0b' },
        { icon: Baby, name: 'Pediatrics', desc: 'Comprehensive child healthcare', color: '#ec4899' },
        { icon: Eye, name: 'Ophthalmology', desc: 'Complete eye care solutions', color: '#06b6d4' },
        { icon: Activity, name: 'General Medicine', desc: 'Primary healthcare services', color: '#22c55e' },
    ];

    const features = [
        { icon: Shield, title: 'Quality Care', desc: 'Internationally accredited healthcare services' },
        { icon: Users, title: 'Expert Doctors', desc: '200+ experienced medical professionals' },
        { icon: Award, title: 'Modern Equipment', desc: 'State-of-the-art medical technology' },
        { icon: Ambulance, title: '24/7 Emergency', desc: 'Round-the-clock emergency services' },
    ];

    const stats = [
        { value: '25+', label: 'Years Experience' },
        { value: '200+', label: 'Expert Doctors' },
        { value: '50K+', label: 'Happy Patients' },
        { value: '99%', label: 'Success Rate' },
    ];

    const doctors = [
        { name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', rating: 4.9, patients: '2.5K+', image: null },
        { name: 'Dr. Michael Chen', specialty: 'Neurologist', rating: 4.8, patients: '2.1K+', image: null },
        { name: 'Dr. Emily Brown', specialty: 'Orthopedic', rating: 4.9, patients: '1.8K+', image: null },
    ];

    const testimonials = [
        { name: 'John Smith', text: 'The care I received was exceptional. The doctors and staff went above and beyond.', rating: 5 },
        { name: 'Maria Garcia', text: 'Professional, caring, and thorough. I highly recommend MediCare Hospital.', rating: 5 },
        { name: 'Robert Johnson', text: 'State-of-the-art facilities and compassionate staff. Best hospital experience.', rating: 5 },
    ];

    return (
        <div className="landing-page">
            {/* Top Bar */}
            <div className="top-bar">
                <div className="container">
                    <div className="top-bar-content">
                        <div className="top-bar-left">
                            <span><Phone size={14} /> +1 800 123 4567</span>
                            <span><Mail size={14} /> info@medicare.com</span>
                        </div>
                        <div className="top-bar-right">
                            <span><Clock size={14} /> Mon - Sat: 8:00 AM - 8:00 PM</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Header */}
            <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
                <div className="container">
                    <div className="header-content">
                        <a href="#" className="logo">
                            <div className="logo-icon">
                                <Stethoscope size={24} />
                            </div>
                            <span>MediCare</span>
                        </a>

                        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
                            <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
                            <a href="#departments" onClick={() => setIsMenuOpen(false)}>Departments</a>
                            <a href="#doctors" onClick={() => setIsMenuOpen(false)}>Doctors</a>
                            <a href="#testimonials" onClick={() => setIsMenuOpen(false)}>Testimonials</a>
                            <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
                        </nav>

                        <div className="header-actions">
                            <a href="#appointment" className="btn btn-primary">
                                Book Appointment
                            </a>
                            <button
                                className="mobile-toggle"
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                            >
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section id="home" className="hero">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <span className="hero-tag">Welcome to MediCare Hospital</span>
                            <h1>Your Health is Our <span className="highlight">Top Priority</span></h1>
                            <p>
                                Experience world-class healthcare with our team of expert doctors,
                                state-of-the-art facilities, and compassionate care. Your journey
                                to better health starts here.
                            </p>
                            <div className="hero-buttons">
                                <a href="#appointment" className="btn btn-primary btn-lg">
                                    <Calendar size={20} />
                                    Book Appointment
                                </a>
                                <a href="#departments" className="btn btn-outline btn-lg">
                                    <ChevronRight size={20} />
                                    Our Services
                                </a>
                            </div>
                            <div className="hero-stats">
                                {stats.map((stat, i) => (
                                    <div key={i} className="stat-item">
                                        <span className="stat-value">{stat.value}</span>
                                        <span className="stat-label">{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="hero-visual">
                            <div className="hero-image-wrapper">
                                <div className="hero-image-placeholder">
                                    <Stethoscope size={100} />
                                    <p>Healthcare Excellence</p>
                                </div>
                            </div>
                            <div className="hero-card card-1">
                                <Shield size={24} />
                                <div>
                                    <strong>Trusted Care</strong>
                                    <p>25+ Years</p>
                                </div>
                            </div>
                            <div className="hero-card card-2">
                                <Users size={24} />
                                <div>
                                    <strong>Expert Team</strong>
                                    <p>200+ Doctors</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="container">
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card">
                                <div className="feature-icon">
                                    <feature.icon size={28} />
                                </div>
                                <h3>{feature.title}</h3>
                                <p>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Departments Section */}
            <section id="departments" className="section bg-light">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Our Departments</span>
                        <h2>Specialized Medical Care</h2>
                        <p>
                            We offer comprehensive healthcare services across multiple specialties,
                            ensuring you receive the best possible care.
                        </p>
                    </div>
                    <div className="departments-grid">
                        {departments.map((dept, index) => (
                            <div key={index} className="department-card">
                                <div
                                    className="department-icon"
                                    style={{ backgroundColor: `${dept.color}15`, color: dept.color }}
                                >
                                    <dept.icon size={32} />
                                </div>
                                <h3>{dept.name}</h3>
                                <p>{dept.desc}</p>
                                <a href="#appointment" className="dept-link">
                                    Learn More <ArrowRight size={16} />
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="section about-section">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-image">
                            <div className="about-image-placeholder">
                                <Activity size={80} />
                                <p>Modern Healthcare Facility</p>
                            </div>
                            <div className="experience-badge">
                                <span className="exp-number">25+</span>
                                <span className="exp-text">Years of<br />Excellence</span>
                            </div>
                        </div>
                        <div className="about-content">
                            <span className="section-tag">About Us</span>
                            <h2>Leading the Way in Medical Excellence</h2>
                            <p>
                                For over 25 years, MediCare Hospital has been at the forefront of
                                healthcare innovation, providing exceptional medical services to our
                                community. Our commitment to patient care and medical excellence has
                                made us a trusted name in healthcare.
                            </p>
                            <ul className="about-features">
                                <li><CheckCircle size={20} /> Board-certified specialists in every department</li>
                                <li><CheckCircle size={20} /> Advanced diagnostic and treatment technologies</li>
                                <li><CheckCircle size={20} /> Patient-centered approach to healthcare</li>
                                <li><CheckCircle size={20} /> Comprehensive insurance coverage accepted</li>
                            </ul>
                            <a href="#appointment" className="btn btn-primary btn-lg">
                                Schedule a Visit <ArrowRight size={18} />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Doctors Section */}
            <section id="doctors" className="section bg-light">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Our Doctors</span>
                        <h2>Meet Our Expert Physicians</h2>
                        <p>
                            Our team of highly qualified doctors are dedicated to providing
                            exceptional medical care with compassion and expertise.
                        </p>
                    </div>
                    <div className="doctors-grid">
                        {doctors.map((doctor, index) => (
                            <div key={index} className="doctor-card">
                                <div className="doctor-image">
                                    <div className="doctor-image-placeholder">
                                        <Users size={50} />
                                    </div>
                                </div>
                                <div className="doctor-info">
                                    <h3>{doctor.name}</h3>
                                    <p className="specialty">{doctor.specialty}</p>
                                    <div className="doctor-meta">
                                        <span><Star size={14} fill="#f59e0b" stroke="#f59e0b" /> {doctor.rating}</span>
                                        <span><Users size={14} /> {doctor.patients} patients</span>
                                    </div>
                                    <a href="#appointment" className="btn btn-outline btn-sm">
                                        Book Appointment
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="section testimonials-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Testimonials</span>
                        <h2>What Our Patients Say</h2>
                        <p>
                            Real stories from real patients who have experienced
                            our commitment to excellence in healthcare.
                        </p>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.map((item, index) => (
                            <div key={index} className="testimonial-card">
                                <Quote size={32} className="quote-icon" />
                                <p className="testimonial-text">{item.text}</p>
                                <div className="testimonial-rating">
                                    {[...Array(item.rating)].map((_, i) => (
                                        <Star key={i} size={16} fill="#f59e0b" stroke="#f59e0b" />
                                    ))}
                                </div>
                                <div className="testimonial-author">
                                    <div className="author-avatar">
                                        {item.name.charAt(0)}
                                    </div>
                                    <span className="author-name">{item.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Appointment Section */}
            <section id="appointment" className="section appointment-section">
                <div className="container">
                    <div className="appointment-grid">
                        <div className="appointment-info">
                            <span className="section-tag">Book Online</span>
                            <h2>Schedule Your Appointment Today</h2>
                            <p>
                                Take the first step towards better health. Book an appointment
                                with our expert doctors and experience exceptional healthcare.
                            </p>
                            <ul className="appointment-features">
                                <li><CheckCircle size={20} /> Easy online booking system</li>
                                <li><CheckCircle size={20} /> Choose your preferred doctor</li>
                                <li><CheckCircle size={20} /> Get appointment confirmation via SMS & Email</li>
                                <li><CheckCircle size={20} /> 24/7 patient support available</li>
                            </ul>
                            <div className="emergency-box">
                                <Ambulance size={32} />
                                <div>
                                    <strong>Emergency Hotline</strong>
                                    <p>+1 800 999 9999</p>
                                </div>
                            </div>
                        </div>
                        <div className="appointment-form-wrapper">
                            {formSubmitted ? (
                                <div className="form-success-message">
                                    <CheckCircle size={60} />
                                    <h3>Appointment Requested!</h3>
                                    <p>We'll contact you shortly to confirm your appointment.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleFormSubmit} className="appointment-form">
                                    <h3>Book Appointment</h3>
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleFormChange}
                                            placeholder="Full Name"
                                            required
                                        />
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleFormChange}
                                                placeholder="Email Address"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleFormChange}
                                                placeholder="Phone Number"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <select
                                                name="department"
                                                value={formData.department}
                                                onChange={handleFormChange}
                                                required
                                            >
                                                <option value="">Select Department</option>
                                                {departments.map((d) => (
                                                    <option key={d.name} value={d.name}>{d.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="date"
                                                name="date"
                                                value={formData.date}
                                                onChange={handleFormChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <button type="submit" className="btn btn-primary btn-lg btn-block">
                                        <Calendar size={20} />
                                        Request Appointment
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="section bg-light">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Contact Us</span>
                        <h2>Get in Touch</h2>
                        <p>Have questions? We're here to help you with all your healthcare needs.</p>
                    </div>
                    <div className="contact-grid">
                        <div className="contact-card">
                            <MapPin size={28} />
                            <h3>Our Location</h3>
                            <p>123 Medical Center Drive<br />New York, NY 10001</p>
                        </div>
                        <div className="contact-card">
                            <Phone size={28} />
                            <h3>Phone Numbers</h3>
                            <p>Main: +1 800 123 4567<br />Emergency: +1 800 999 9999</p>
                        </div>
                        <div className="contact-card">
                            <Mail size={28} />
                            <h3>Email Address</h3>
                            <p>info@medicare.com<br />appointments@medicare.com</p>
                        </div>
                        <div className="contact-card">
                            <Clock size={28} />
                            <h3>Working Hours</h3>
                            <p>Mon - Sat: 8:00 AM - 8:00 PM<br />Emergency: 24/7</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <a href="#" className="logo">
                                <div className="logo-icon">
                                    <Stethoscope size={24} />
                                </div>
                                <span>MediCare</span>
                            </a>
                            <p>
                                Providing exceptional healthcare services for over 25 years.
                                Your health is our priority.
                            </p>
                            <div className="footer-contact">
                                <span><Phone size={16} /> +1 800 123 4567</span>
                                <span><Mail size={16} /> info@medicare.com</span>
                            </div>
                        </div>
                        <div className="footer-links">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><a href="#home">Home</a></li>
                                <li><a href="#departments">Departments</a></li>
                                <li><a href="#doctors">Our Doctors</a></li>
                                <li><a href="#appointment">Book Appointment</a></li>
                            </ul>
                        </div>
                        <div className="footer-links">
                            <h4>Services</h4>
                            <ul>
                                <li><a href="#">Cardiology</a></li>
                                <li><a href="#">Neurology</a></li>
                                <li><a href="#">Orthopedics</a></li>
                                <li><a href="#">Pediatrics</a></li>
                            </ul>
                        </div>
                        <div className="footer-links">
                            <h4>Support</h4>
                            <ul>
                                <li><a href="#contact">Contact Us</a></li>
                                <li><a href="#">FAQs</a></li>
                                <li><a href="#">Privacy Policy</a></li>
                                <li><a href="#">Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; {new Date().getFullYear()} MediCare Hospital. All rights reserved.</p>
                    </div>
                </div>
            </footer>

            {/* Scroll to Top */}
            {showScrollTop && (
                <button className="scroll-to-top" onClick={scrollToTop}>
                    <ChevronUp size={24} />
                </button>
            )}
        </div>
    );
}

export default App;
