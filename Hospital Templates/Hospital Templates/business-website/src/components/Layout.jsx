import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Clock, MapPin, Facebook, Twitter, Instagram, Linkedin, ChevronUp, Activity } from 'lucide-react';
import './Layout.css';

const Layout = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [showScrollTop, setShowScrollTop] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
            setShowScrollTop(window.scrollY > 500);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMenuOpen(false);
        window.scrollTo(0, 0);
    }, [location]);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About' },
        { path: '/services', label: 'Services' },
        { path: '/doctors', label: 'Doctors' },
        { path: '/contact', label: 'Contact' },
    ];

    return (
        <div className="layout">
            {/* Top Bar */}
            <div className="top-bar">
                <div className="container top-bar-content">
                    <div className="top-bar-left">
                        <a href="tel:+18001234567" className="top-bar-item">
                            <Phone size={14} />
                            <span>+1 800 123 4567</span>
                        </a>
                        <a href="mailto:info@hospital.com" className="top-bar-item">
                            <Mail size={14} />
                            <span>info@hospital.com</span>
                        </a>
                        <span className="top-bar-item">
                            <Clock size={14} />
                            <span>Open 24/7</span>
                        </span>
                    </div>
                    <div className="top-bar-right">
                        <span className="top-bar-item">
                            <MapPin size={14} />
                            <span>123 Medical Center Dr, New York</span>
                        </span>
                        <div className="social-links">
                            <a href="#" aria-label="Facebook"><Facebook size={14} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={14} /></a>
                            <a href="#" aria-label="Instagram"><Instagram size={14} /></a>
                            <a href="#" aria-label="LinkedIn"><Linkedin size={14} /></a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Header */}
            <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
                <div className="container header-content">
                    <Link to="/" className="logo">
                        <div className="logo-icon">
                            <Activity size={28} />
                        </div>
                        <div className="logo-text">
                            <span className="logo-name">City General</span>
                            <span className="logo-tagline">Hospital</span>
                        </div>
                    </Link>

                    <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link to="/appointment" className="btn btn-primary nav-cta">
                            Book Appointment
                        </Link>
                    </nav>

                    <button
                        className="menu-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="main">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-top">
                    <div className="container footer-grid">
                        <div className="footer-col">
                            <div className="footer-logo">
                                <div className="logo-icon">
                                    <Activity size={28} />
                                </div>
                                <div className="logo-text">
                                    <span className="logo-name">City General</span>
                                    <span className="logo-tagline">Hospital</span>
                                </div>
                            </div>
                            <p className="footer-about">
                                Providing exceptional healthcare services with compassion, innovation, and excellence for over 50 years.
                            </p>
                            <div className="footer-social">
                                <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
                                <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
                                <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
                                <a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
                            </div>
                        </div>

                        <div className="footer-col">
                            <h4>Quick Links</h4>
                            <ul className="footer-links">
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/about">About Us</Link></li>
                                <li><Link to="/services">Our Services</Link></li>
                                <li><Link to="/doctors">Our Doctors</Link></li>
                                <li><Link to="/contact">Contact Us</Link></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h4>Services</h4>
                            <ul className="footer-links">
                                <li><Link to="/services">Cardiology</Link></li>
                                <li><Link to="/services">Neurology</Link></li>
                                <li><Link to="/services">Orthopedics</Link></li>
                                <li><Link to="/services">Pediatrics</Link></li>
                                <li><Link to="/services">Emergency Care</Link></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h4>Contact Info</h4>
                            <div className="contact-info">
                                <div className="contact-item">
                                    <MapPin size={18} />
                                    <span>123 Medical Center Drive<br />New York, NY 10001</span>
                                </div>
                                <div className="contact-item">
                                    <Phone size={18} />
                                    <span>+1 800 123 4567</span>
                                </div>
                                <div className="contact-item">
                                    <Mail size={18} />
                                    <span>info@hospital.com</span>
                                </div>
                                <div className="contact-item">
                                    <Clock size={18} />
                                    <span>24/7 Emergency Services</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="container footer-bottom-content">
                        <p>&copy; {new Date().getFullYear()} City General Hospital. All rights reserved.</p>
                        <div className="footer-bottom-links">
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                            <a href="#">Cookie Policy</a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Scroll to Top */}
            {showScrollTop && (
                <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
                    <ChevronUp size={24} />
                </button>
            )}

            {/* Mobile Menu Overlay */}
            {isMenuOpen && <div className="menu-overlay" onClick={() => setIsMenuOpen(false)} />}
        </div>
    );
};

export default Layout;
