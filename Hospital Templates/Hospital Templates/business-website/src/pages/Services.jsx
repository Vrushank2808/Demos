import { Link } from 'react-router-dom';
import { Heart, Brain, Bone, Baby, Stethoscope, Ambulance, Eye, Pill, Activity, Scan, Syringe, TestTube, ArrowRight, Check, Phone } from 'lucide-react';
import './Services.css';

const Services = () => {
    const departments = [
        {
            icon: Heart,
            name: 'Cardiology',
            desc: 'Comprehensive heart care including diagnostics, treatment, and cardiac rehabilitation.',
            services: ['Angioplasty', 'Bypass Surgery', 'ECG & Echo', 'Pacemaker Implantation'],
            color: '#dc2626'
        },
        {
            icon: Brain,
            name: 'Neurology',
            desc: 'Expert care for brain, spine, and nervous system disorders.',
            services: ['Brain Surgery', 'Spine Treatment', 'EEG', 'Stroke Care'],
            color: '#7c3aed'
        },
        {
            icon: Bone,
            name: 'Orthopedics',
            desc: 'Complete care for bones, joints, muscles, and sports injuries.',
            services: ['Joint Replacement', 'Fracture Care', 'Arthroscopy', 'Physical Therapy'],
            color: '#059669'
        },
        {
            icon: Baby,
            name: 'Pediatrics',
            desc: 'Specialized healthcare for infants, children, and adolescents.',
            services: ['Vaccinations', 'Growth Monitoring', 'Pediatric Surgery', 'NICU'],
            color: '#f59e0b'
        },
        {
            icon: Stethoscope,
            name: 'General Medicine',
            desc: 'Primary care and internal medicine for adults of all ages.',
            services: ['Health Checkups', 'Chronic Disease Management', 'Preventive Care', 'Consultations'],
            color: '#0ea5e9'
        },
        {
            icon: Ambulance,
            name: 'Emergency Care',
            desc: '24/7 emergency services with rapid response and critical care.',
            services: ['Trauma Care', 'Critical Care', 'Emergency Surgery', 'Ambulance Services'],
            color: '#ef4444'
        },
        {
            icon: Eye,
            name: 'Ophthalmology',
            desc: 'Complete eye care including surgeries and vision correction.',
            services: ['Cataract Surgery', 'LASIK', 'Glaucoma Treatment', 'Retina Care'],
            color: '#06b6d4'
        },
        {
            icon: Activity,
            name: 'Dermatology',
            desc: 'Advanced treatments for skin, hair, and nail conditions.',
            services: ['Skin Cancer Treatment', 'Cosmetic Procedures', 'Laser Therapy', 'Allergy Testing'],
            color: '#ec4899'
        },
    ];

    const specialServices = [
        { icon: Scan, title: 'Advanced Imaging', desc: 'MRI, CT Scan, X-Ray, and Ultrasound with latest technology' },
        { icon: TestTube, title: 'Laboratory Services', desc: 'Complete diagnostic lab with fast and accurate results' },
        { icon: Syringe, title: 'Vaccination Center', desc: 'Full range of vaccines for all ages' },
        { icon: Pill, title: 'Pharmacy', desc: '24/7 in-house pharmacy with all medicines' },
    ];

    return (
        <div className="services-page">
            {/* Page Header */}
            <section className="page-hero">
                <div className="container">
                    <div className="page-hero-content">
                        <span className="section-tag">Our Services</span>
                        <h1>Comprehensive Healthcare Services</h1>
                        <p>
                            From routine checkups to complex surgeries, we provide a full spectrum of
                            medical services with state-of-the-art facilities and expert care.
                        </p>
                    </div>
                </div>
            </section>

            {/* Departments Grid */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Departments</span>
                        <h2 className="section-title">Medical Departments</h2>
                        <p className="section-subtitle">
                            Our hospital houses multiple specialized departments, each staffed with
                            experienced professionals dedicated to providing the best care.
                        </p>
                    </div>
                    <div className="departments-grid">
                        {departments.map((dept, index) => (
                            <div className="department-card" key={index}>
                                <div className="dept-icon" style={{ backgroundColor: `${dept.color}15`, color: dept.color }}>
                                    <dept.icon size={28} />
                                </div>
                                <h3>{dept.name}</h3>
                                <p>{dept.desc}</p>
                                <ul className="dept-services">
                                    {dept.services.map((service, idx) => (
                                        <li key={idx}>
                                            <Check size={14} />
                                            {service}
                                        </li>
                                    ))}
                                </ul>
                                <Link to="/appointment" className="dept-link" style={{ color: dept.color }}>
                                    Book Appointment <ArrowRight size={16} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Special Services */}
            <section className="section bg-light">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Additional Services</span>
                        <h2 className="section-title">Support Services</h2>
                    </div>
                    <div className="special-services-grid">
                        {specialServices.map((service, index) => (
                            <div className="special-service-card" key={index}>
                                <div className="special-icon">
                                    <service.icon size={24} />
                                </div>
                                <div className="special-content">
                                    <h3>{service.title}</h3>
                                    <p>{service.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Insurance Partners */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Insurance</span>
                        <h2 className="section-title">Insurance Partners</h2>
                        <p className="section-subtitle">
                            We work with major insurance providers to ensure accessible healthcare for all.
                        </p>
                    </div>
                    <div className="insurance-grid">
                        {['Aetna', 'Blue Cross', 'Cigna', 'United Healthcare', 'Medicare', 'Medicaid'].map((partner, index) => (
                            <div className="insurance-card" key={index}>
                                <span>{partner}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Need Medical Assistance?</h2>
                        <p>Our team is ready to help you with any healthcare needs.</p>
                        <div className="cta-buttons">
                            <Link to="/appointment" className="btn btn-white btn-lg">
                                Book Appointment
                                <ArrowRight size={18} />
                            </Link>
                            <a href="tel:+18001234567" className="btn btn-outline btn-lg cta-phone">
                                <Phone size={20} />
                                Emergency: +1 800 123 4567
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
