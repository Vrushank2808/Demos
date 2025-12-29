import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Utensils, Phone, Mail, MapPin, Clock, Menu, X, Facebook, Instagram, Twitter } from 'lucide-react';
import './Layout.css';

const Layout = ({ children }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About' },
        { path: '/menu', label: 'Menu' },
        { path: '/gallery', label: 'Gallery' },
        { path: '/contact', label: 'Contact' }
    ];

    return (
        <div className="layout">
            {/* Top Bar */}
            <div className="top-bar" role="banner">
                <div className="container top-bar-content">
                    <div className="top-bar-info">
                        <a href="tel:+1234567890" aria-label="Call us at +1 234 567 890">
                            <Phone size={14} aria-hidden="true" /> +1 (234) 567-890
                        </a>
                        <a href="mailto:hello@savoria.com" aria-label="Email us at hello@savoria.com">
                            <Mail size={14} aria-hidden="true" /> hello@savoria.com
                        </a>
                        <span><Clock size={14} aria-hidden="true" /> Mon-Sun: 10AM - 11PM</span>
                    </div>
                    <div className="top-bar-social" aria-label="Social media links">
                        <a href="https://facebook.com/savoria" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook"><Facebook size={16} aria-hidden="true" /></a>
                        <a href="https://instagram.com/savoria" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram"><Instagram size={16} aria-hidden="true" /></a>
                        <a href="https://twitter.com/savoria" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Twitter"><Twitter size={16} aria-hidden="true" /></a>
                    </div>
                </div>
            </div>

            {/* Navbar */}
            <nav className="navbar" role="navigation" aria-label="Main navigation">
                <div className="container navbar-content">
                    <Link to="/" className="logo" aria-label="Savoria Restaurant - Home">
                        <Utensils className="logo-icon" aria-hidden="true" />
                        <span>Savoria</span>
                    </Link>

                    <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`} role="menubar">
                        {navLinks.map(link => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={location.pathname === link.path ? 'active' : ''}
                                onClick={() => setMobileMenuOpen(false)}
                                role="menuitem"
                                aria-current={location.pathname === link.path ? 'page' : undefined}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div className="nav-actions">
                        <Link to="/contact" className="btn btn-primary">Book a Table</Link>
                    </div>

                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-nav"
                        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                    >
                        {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main id="main-content" role="main">{children}</main>

            {/* Footer */}
            <footer className="footer" role="contentinfo">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <Link to="/" className="logo" aria-label="Savoria Restaurant - Home">
                                <Utensils className="logo-icon" aria-hidden="true" />
                                <span>Savoria</span>
                            </Link>
                            <p>Experience culinary excellence at Savoria. Award-winning cuisine crafted with passion, served in an elegant atmosphere.</p>
                            <div className="footer-social" aria-label="Social media links">
                                <a href="https://facebook.com/savoria" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook"><Facebook size={20} aria-hidden="true" /></a>
                                <a href="https://instagram.com/savoria" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram"><Instagram size={20} aria-hidden="true" /></a>
                                <a href="https://twitter.com/savoria" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Twitter"><Twitter size={20} aria-hidden="true" /></a>
                            </div>
                        </div>

                        <nav className="footer-links" aria-label="Footer navigation">
                            <h4>Quick Links</h4>
                            {navLinks.map(link => (
                                <Link key={link.path} to={link.path}>{link.label}</Link>
                            ))}
                        </nav>

                        <address className="footer-contact">
                            <h4>Contact Us</h4>
                            <p><Phone size={16} aria-hidden="true" /> <a href="tel:+1234567890">+1 (234) 567-890</a></p>
                            <p><Mail size={16} aria-hidden="true" /> <a href="mailto:hello@savoria.com">hello@savoria.com</a></p>
                            <p><MapPin size={16} aria-hidden="true" /> 123 Gourmet Street, Food City, FC 12345</p>
                        </address>

                        <div className="footer-hours">
                            <h4>Opening Hours</h4>
                            <p>Monday - Friday</p>
                            <time>10:00 AM - 11:00 PM</time>
                            <p>Saturday - Sunday</p>
                            <time>9:00 AM - 12:00 AM</time>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>&copy; {new Date().getFullYear()} Savoria Restaurant. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
