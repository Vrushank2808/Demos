import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, CheckCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    const contactInfo = [
        { icon: MapPin, title: 'Our Location', lines: ['123 Medical Center Drive', 'New York, NY 10001'] },
        { icon: Phone, title: 'Phone Numbers', lines: ['Main: +1 800 123 4567', 'Emergency: +1 800 999 9999'] },
        { icon: Mail, title: 'Email Address', lines: ['info@hospital.com', 'appointments@hospital.com'] },
        { icon: Clock, title: 'Working Hours', lines: ['Mon-Fri: 8:00 AM - 8:00 PM', 'Sat-Sun: 9:00 AM - 5:00 PM'] },
    ];

    return (
        <div className="contact-page">
            {/* Page Header */}
            <section className="page-hero">
                <div className="container">
                    <div className="page-hero-content">
                        <span className="section-tag">Contact Us</span>
                        <h1>Get in Touch</h1>
                        <p>
                            Have questions? We'd love to hear from you. Send us a message
                            and we'll respond as soon as possible.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="section-sm">
                <div className="container">
                    <div className="contact-info-grid">
                        {contactInfo.map((item, index) => (
                            <div className="contact-info-card" key={index}>
                                <div className="info-icon">
                                    <item.icon size={24} />
                                </div>
                                <h3>{item.title}</h3>
                                {item.lines.map((line, idx) => (
                                    <p key={idx}>{line}</p>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map */}
            <section className="section bg-light">
                <div className="container">
                    <div className="contact-grid">
                        {/* Form */}
                        <div className="contact-form-wrapper">
                            <div className="form-header">
                                <MessageSquare size={24} />
                                <div>
                                    <h2>Send Us a Message</h2>
                                    <p>Fill out the form below and we'll get back to you shortly.</p>
                                </div>
                            </div>

                            {submitted && (
                                <div className="form-success">
                                    <CheckCircle size={24} />
                                    <p>Thank you! Your message has been sent successfully.</p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Full Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="John Doe"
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
                                            placeholder="john@example.com"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+1 234 567 890"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Subject *</label>
                                        <select
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select a subject</option>
                                            <option value="appointment">Appointment Inquiry</option>
                                            <option value="general">General Information</option>
                                            <option value="billing">Billing Question</option>
                                            <option value="feedback">Feedback</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Message *</label>
                                    <textarea
                                        name="message"
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="How can we help you?"
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary btn-lg">
                                    <Send size={18} />
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Map */}
                        <div className="map-wrapper">
                            <div className="map-placeholder">
                                <MapPin size={60} />
                                <p>Interactive Map</p>
                                <span>123 Medical Center Drive, New York</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Emergency CTA */}
            <section className="emergency-section">
                <div className="container">
                    <div className="emergency-content">
                        <div className="emergency-text">
                            <h2>24/7 Emergency Services</h2>
                            <p>For life-threatening emergencies, please call immediately or visit our Emergency Department.</p>
                        </div>
                        <a href="tel:+18009999999" className="btn btn-white btn-lg">
                            <Phone size={20} />
                            Call Emergency: +1 800 999 9999
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
