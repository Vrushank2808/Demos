import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Coffee, Phone, Mail, Clock, MapPin, Menu, X, Facebook, Instagram, Twitter } from 'lucide-react';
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
        <div className="site-wrapper">
            {/* Top Bar */}
            <div className="top-bar">
                <div className="container top-bar-container">
                    <div className="top-bar-left">
                        <span><Phone size={14} /> +1 (234) 567-8900</span>
                        <span><Mail size={14} /> hello@brewandbites.com</span>
                    </div>
                    <div className="top-bar-right">
                        <span><Clock size={14} /> Mon-Fri: 7AM - 9PM | Sat-Sun: 8AM - 10PM</span>
                    </div>
                </div>
            </div>

            {/* Header */}
            <header className="header">
                <div className="container header-container">
                    {/* Logo */}
                    <Link to="/" className="logo">
                        <Coffee size={32} />
                        <span>Brew & Bites</span>
                    </Link>

                    {/* Navigation */}
                    <nav className={`nav ${mobileMenuOpen ? 'active' : ''}`}>
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* CTA & Mobile Menu */}
                    <div className="header-right">
                        <Link to="/contact" className="btn btn-primary header-cta">
                            Book a Table
                        </Link>
                        <button
                            className="mobile-menu-btn"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="main-content">
                {children}
            </main>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-grid">
                        {/* Brand */}
                        <div className="footer-brand">
                            <Link to="/" className="footer-logo">
                                <Coffee size={32} />
                                <span>Brew & Bites</span>
                            </Link>
                            <p>Your neighborhood cafe serving artisan coffee and delicious food since 2020. We're passionate about quality and community.</p>
                            <div className="footer-social">
                                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                    <Facebook size={20} />
                                </a>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                    <Instagram size={20} />
                                </a>
                                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                                    <Twitter size={20} />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="footer-links">
                            <h4>Quick Links</h4>
                            <ul>
                                {navLinks.map((link) => (
                                    <li key={link.path}>
                                        <Link to={link.path}>{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="footer-contact">
                            <h4>Contact Us</h4>
                            <ul>
                                <li><MapPin size={18} /> 123 Coffee Street, Brew City</li>
                                <li><Phone size={18} /> +1 (234) 567-8900</li>
                                <li><Mail size={18} /> hello@brewandbites.com</li>
                            </ul>
                        </div>

                        {/* Opening Hours */}
                        <div className="footer-hours">
                            <h4>Opening Hours</h4>
                            <ul>
                                <li><span>Monday - Friday</span><span>7:00 AM - 9:00 PM</span></li>
                                <li><span>Saturday</span><span>8:00 AM - 10:00 PM</span></li>
                                <li><span>Sunday</span><span>8:00 AM - 10:00 PM</span></li>
                            </ul>
                        </div>
                    </div>

                    {/* Footer Bottom */}
                    <div className="footer-bottom">
                        <p>&copy; 2024 Brew & Bites. All rights reserved. | Demo Project</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;

