import { Link } from 'react-router-dom';
import {
    Heart, Brain, Bone, Baby, Stethoscope, Ambulance,
    ArrowRight, Check, Star, Users, Award, Clock,
    ChevronRight, Phone, Calendar, Shield
} from 'lucide-react';
import './Home.css';

const Home = () => {
    const services = [
        { icon: Heart, name: 'Cardiology', desc: 'Complete heart care with advanced diagnostics and treatments' },
        { icon: Brain, name: 'Neurology', desc: 'Expert care for brain, spine, and nervous system conditions' },
        { icon: Bone, name: 'Orthopedics', desc: 'Comprehensive bone, joint, and muscle care services' },
        { icon: Baby, name: 'Pediatrics', desc: 'Specialized healthcare for infants, children, and teens' },
        { icon: Stethoscope, name: 'General Medicine', desc: 'Primary care and internal medicine services' },
        { icon: Ambulance, name: 'Emergency Care', desc: '24/7 emergency services with rapid response teams' },
    ];

    const doctors = [
        { name: 'Dr. Sarah Johnson', specialty: 'Cardiology', image: null, rating: 4.9 },
        { name: 'Dr. Michael Chen', specialty: 'Neurology', image: null, rating: 4.8 },
        { name: 'Dr. Amanda Rodriguez', specialty: 'Orthopedics', image: null, rating: 4.9 },
        { name: 'Dr. James Thompson', specialty: 'Pediatrics', image: null, rating: 4.7 },
    ];

    const stats = [
        { value: '50+', label: 'Years of Excellence' },
        { value: '200+', label: 'Expert Doctors' },
        { value: '50,000+', label: 'Happy Patients' },
        { value: '98%', label: 'Patient Satisfaction' },
    ];

    const testimonials = [
        { name: 'Robert Williams', text: 'The care I received was exceptional. The doctors and staff made me feel comfortable throughout my treatment.', rating: 5 },
        { name: 'Lisa Anderson', text: 'State-of-the-art facilities and compassionate staff. I highly recommend City General Hospital for anyone seeking quality healthcare.', rating: 5 },
        { name: 'David Kim', text: 'From emergency care to follow-up appointments, every interaction has been professional and caring.', rating: 5 },
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg"></div>
                <div className="container hero-content">
                    <div className="hero-text">
                        <span className="hero-tag">Welcome to City General Hospital</span>
                        <h1 className="hero-title">
                            Excellence in <span className="text-gradient">Healthcare</span> Services
                        </h1>
                        <p className="hero-subtitle">
                            Providing compassionate, world-class medical care with cutting-edge technology
                            and a team of expert healthcare professionals dedicated to your well-being.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/appointment" className="btn btn-primary btn-lg">
                                <Calendar size={20} />
                                Book Appointment
                            </Link>
                            <Link to="/services" className="btn btn-secondary btn-lg">
                                Our Services
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                        <div className="hero-features">
                            <div className="hero-feature">
                                <Check size={18} />
                                <span>24/7 Emergency</span>
                            </div>
                            <div className="hero-feature">
                                <Check size={18} />
                                <span>Expert Doctors</span>
                            </div>
                            <div className="hero-feature">
                                <Check size={18} />
                                <span>Modern Equipment</span>
                            </div>
                        </div>
                    </div>
                    <div className="hero-image">
                        <div className="hero-image-wrapper">
                            <div className="hero-image-placeholder">
                                <Stethoscope size={80} />
                            </div>
                            <div className="hero-badge top">
                                <Award size={20} />
                                <div>
                                    <span className="badge-value">A+</span>
                                    <span className="badge-label">Accredited</span>
                                </div>
                            </div>
                            <div className="hero-badge bottom">
                                <Users size={20} />
                                <div>
                                    <span className="badge-value">50K+</span>
                                    <span className="badge-label">Patients</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div className="stat-item" key={index}>
                                <span className="stat-value">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="section services-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Our Services</span>
                        <h2 className="section-title">Comprehensive Medical Services</h2>
                        <p className="section-subtitle">
                            We offer a wide range of medical services to meet all your healthcare needs
                            with state-of-the-art facilities and experienced professionals.
                        </p>
                    </div>
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <div className="service-card" key={index}>
                                <div className="service-icon">
                                    <service.icon size={28} />
                                </div>
                                <h3>{service.name}</h3>
                                <p>{service.desc}</p>
                                <Link to="/services" className="service-link">
                                    Learn More <ChevronRight size={16} />
                                </Link>
                            </div>
                        ))}
                    </div>
                    <div className="text-center">
                        <Link to="/services" className="btn btn-primary btn-lg">
                            View All Services
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="section about-section bg-light">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-image">
                            <div className="about-image-placeholder">
                                <Shield size={60} />
                            </div>
                            <div className="experience-badge">
                                <span className="exp-value">50+</span>
                                <span className="exp-label">Years of Excellence</span>
                            </div>
                        </div>
                        <div className="about-content">
                            <span className="section-tag">About Us</span>
                            <h2 className="section-title">Your Health is Our Top Priority</h2>
                            <p className="about-text">
                                City General Hospital has been at the forefront of healthcare innovation for over
                                50 years. Our commitment to excellence, compassion, and patient-centered care has
                                made us a trusted name in the medical community.
                            </p>
                            <ul className="about-features">
                                <li><Check size={20} /> State-of-the-art medical technology</li>
                                <li><Check size={20} /> Board-certified physicians and specialists</li>
                                <li><Check size={20} /> Patient-centered approach to care</li>
                                <li><Check size={20} /> Comprehensive insurance coverage support</li>
                            </ul>
                            <Link to="/about" className="btn btn-primary">
                                Learn More About Us
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Doctors Section */}
            <section className="section doctors-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Our Team</span>
                        <h2 className="section-title">Meet Our Expert Doctors</h2>
                        <p className="section-subtitle">
                            Our team of dedicated healthcare professionals brings together expertise,
                            experience, and compassion to deliver exceptional patient care.
                        </p>
                    </div>
                    <div className="doctors-grid">
                        {doctors.map((doctor, index) => (
                            <div className="doctor-card" key={index}>
                                <div className="doctor-image">
                                    <div className="doctor-avatar">
                                        {doctor.name.split(' ').slice(1).map(n => n[0]).join('')}
                                    </div>
                                </div>
                                <div className="doctor-info">
                                    <h3>{doctor.name}</h3>
                                    <span className="doctor-specialty">{doctor.specialty}</span>
                                    <div className="doctor-rating">
                                        <Star size={16} fill="#f59e0b" color="#f59e0b" />
                                        <span>{doctor.rating} Rating</span>
                                    </div>
                                </div>
                                <Link to="/doctors" className="btn btn-outline btn-sm">
                                    View Profile
                                </Link>
                            </div>
                        ))}
                    </div>
                    <div className="text-center">
                        <Link to="/doctors" className="btn btn-primary btn-lg">
                            View All Doctors
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="section testimonials-section bg-light">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Testimonials</span>
                        <h2 className="section-title">What Our Patients Say</h2>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.map((testimonial, index) => (
                            <div className="testimonial-card" key={index}>
                                <div className="testimonial-rating">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                                    ))}
                                </div>
                                <p className="testimonial-text">"{testimonial.text}"</p>
                                <div className="testimonial-author">
                                    <div className="author-avatar">
                                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <span className="author-name">{testimonial.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Schedule Your Visit?</h2>
                        <p>Book an appointment today and take the first step towards better health.</p>
                        <div className="cta-buttons">
                            <Link to="/appointment" className="btn btn-white btn-lg">
                                <Calendar size={20} />
                                Book Appointment
                            </Link>
                            <a href="tel:+18001234567" className="btn btn-outline btn-lg cta-phone">
                                <Phone size={20} />
                                +1 800 123 4567
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
