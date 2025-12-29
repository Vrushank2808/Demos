import { Link } from 'react-router-dom';
import { Check, Award, Users, Shield, Heart, Target, Eye, Clock, ArrowRight } from 'lucide-react';
import './About.css';

const About = () => {
    const values = [
        { icon: Heart, title: 'Compassion', desc: 'We treat every patient with kindness, empathy, and respect.' },
        { icon: Shield, title: 'Excellence', desc: 'We strive for the highest standards in medical care.' },
        { icon: Users, title: 'Teamwork', desc: 'We collaborate to deliver the best patient outcomes.' },
        { icon: Target, title: 'Innovation', desc: 'We embrace new technologies and methods.' },
    ];

    const milestones = [
        { year: '1974', title: 'Foundation', desc: 'City General Hospital was established with 50 beds.' },
        { year: '1990', title: 'Expansion', desc: 'Opened new wings for specialized departments.' },
        { year: '2005', title: 'Technology', desc: 'Implemented advanced diagnostic equipment.' },
        { year: '2020', title: 'Recognition', desc: 'Received national excellence in healthcare award.' },
    ];

    return (
        <div className="about-page">
            {/* Page Header */}
            <section className="page-hero">
                <div className="container">
                    <div className="page-hero-content">
                        <span className="section-tag">About Us</span>
                        <h1>Excellence in Healthcare Since 1974</h1>
                        <p>
                            For over 50 years, City General Hospital has been at the forefront of healthcare excellence,
                            combining medical expertise with compassionate care.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section">
                <div className="container">
                    <div className="mv-grid">
                        <div className="mv-card">
                            <div className="mv-icon">
                                <Target size={32} />
                            </div>
                            <h3>Our Mission</h3>
                            <p>
                                To provide exceptional healthcare services that improve the health and well-being
                                of our community through compassionate care, medical excellence, and innovation.
                            </p>
                        </div>
                        <div className="mv-card">
                            <div className="mv-icon">
                                <Eye size={32} />
                            </div>
                            <h3>Our Vision</h3>
                            <p>
                                To be the region's leading healthcare provider, recognized for outstanding patient
                                experiences, clinical outcomes, and community impact.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="section bg-light">
                <div className="container">
                    <div className="story-grid">
                        <div className="story-image">
                            <div className="story-image-placeholder">
                                <Award size={60} />
                            </div>
                        </div>
                        <div className="story-content">
                            <span className="section-tag">Our Story</span>
                            <h2 className="section-title">A Legacy of Healing</h2>
                            <p>
                                Founded in 1974, City General Hospital began as a small community hospital with
                                a big vision. Over the decades, we have grown into a comprehensive medical center
                                offering a wide range of specialized services.
                            </p>
                            <p>
                                Our journey has been marked by continuous improvement, technological advancement,
                                and an unwavering commitment to patient care. Today, we serve thousands of patients
                                annually while maintaining the personal touch that has defined us from the start.
                            </p>
                            <ul className="story-features">
                                <li><Check size={20} /> 200+ Expert Physicians</li>
                                <li><Check size={20} /> 500+ Dedicated Staff</li>
                                <li><Check size={20} /> 300+ Hospital Beds</li>
                                <li><Check size={20} /> 20+ Medical Departments</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Our Values</span>
                        <h2 className="section-title">What Drives Us</h2>
                        <p className="section-subtitle">
                            Our core values guide every decision we make and every interaction we have with patients.
                        </p>
                    </div>
                    <div className="values-grid">
                        {values.map((value, index) => (
                            <div className="value-card" key={index}>
                                <div className="value-icon">
                                    <value.icon size={28} />
                                </div>
                                <h3>{value.title}</h3>
                                <p>{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="section bg-light">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Our Journey</span>
                        <h2 className="section-title">Milestones in Excellence</h2>
                    </div>
                    <div className="timeline">
                        {milestones.map((milestone, index) => (
                            <div className="timeline-item" key={index}>
                                <div className="timeline-dot"></div>
                                <div className="timeline-content">
                                    <span className="timeline-year">{milestone.year}</span>
                                    <h3>{milestone.title}</h3>
                                    <p>{milestone.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Why Choose Us</span>
                        <h2 className="section-title">The City General Difference</h2>
                    </div>
                    <div className="why-grid">
                        <div className="why-item">
                            <div className="why-number">01</div>
                            <div className="why-content">
                                <h3>Expert Medical Team</h3>
                                <p>Our physicians are leaders in their fields, bringing expertise and experience to every patient.</p>
                            </div>
                        </div>
                        <div className="why-item">
                            <div className="why-number">02</div>
                            <div className="why-content">
                                <h3>State-of-the-Art Facilities</h3>
                                <p>We invest in the latest medical technology to ensure accurate diagnoses and effective treatments.</p>
                            </div>
                        </div>
                        <div className="why-item">
                            <div className="why-number">03</div>
                            <div className="why-content">
                                <h3>Patient-Centered Care</h3>
                                <p>Every decision we make starts with what's best for our patients and their families.</p>
                            </div>
                        </div>
                        <div className="why-item">
                            <div className="why-number">04</div>
                            <div className="why-content">
                                <h3>24/7 Emergency Services</h3>
                                <p>Our emergency department is always ready to provide immediate, life-saving care.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Experience Better Healthcare?</h2>
                        <p>Join thousands of patients who trust City General Hospital with their health.</p>
                        <Link to="/appointment" className="btn btn-white btn-lg">
                            Book an Appointment
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
