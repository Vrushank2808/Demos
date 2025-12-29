import { Link } from 'react-router-dom';
import {
  ChefHat,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Heart,
  ArrowUp
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/menu', label: 'Our Menu' },
    { path: '/offers', label: 'Special Offers' },
    { path: '/client-needs', label: 'Services' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
  ];

  const menuCategories = [
    { label: 'Appetizers' },
    { label: 'Main Course' },
    { label: 'Desserts' },
    { label: 'Beverages' },
    { label: 'Special Diet' },
    { label: 'Kids Menu' },
  ];

  return (
    <footer className="footer">
      {/* Decorative Wave */}
      <div className="footer-wave">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V0H1380C1320 0 1200 0 1080 0C960 0 840 0 720 0C600 0 480 0 360 0C240 0 120 0 60 0H0V120Z" fill="currentColor" />
        </svg>
      </div>

      <div className="footer-content">
        <div className="footer-container">
          <div className="footer-grid">
            {/* Brand Section */}
            <motion.div
              className="footer-brand"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link to="/" className="footer-logo">
                <ChefHat size={40} className="footer-logo-icon" />
                <span>
                  <span className="footer-logo-primary">Savoria</span>
                  <span className="footer-logo-secondary">Restaurant</span>
                </span>
              </Link>
              <p className="footer-description">
                Experience culinary excellence in every bite. Our passionate chefs craft
                unforgettable dishes using the finest ingredients, bringing you a symphony
                of flavors from around the world.
              </p>
              <div className="footer-socials">
                <a href="#" className="social-link facebook" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="#" className="social-link instagram" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="#" className="social-link twitter" aria-label="Twitter">
                  <Twitter size={20} />
                </a>
                <a href="#" className="social-link youtube" aria-label="Youtube">
                  <Youtube size={20} />
                </a>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              className="footer-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Menu Categories */}
            <motion.div
              className="footer-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="footer-title">Our Menu</h3>
              <ul className="footer-links">
                {menuCategories.map((category) => (
                  <li key={category.label}>
                    <Link to="/menu" className="footer-link">
                      {category.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              className="footer-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="footer-title">Contact Us</h3>
              <ul className="footer-contact">
                <li>
                  <MapPin size={18} className="contact-icon" />
                  <span>123 Gourmet Street, Food City, FC 12345</span>
                </li>
                <li>
                  <Phone size={18} className="contact-icon" />
                  <a href="tel:+1234567890">+1 (234) 567-890</a>
                </li>
                <li>
                  <Mail size={18} className="contact-icon" />
                  <a href="mailto:hello@savoria.com">hello@savoria.com</a>
                </li>
                <li>
                  <Clock size={18} className="contact-icon" />
                  <span>Mon - Sun: 10:00 AM - 11:00 PM</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Newsletter */}
          <motion.div
            className="footer-newsletter"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="newsletter-content">
              <h3>Subscribe to Our Newsletter</h3>
              <p>Get exclusive offers, new menu updates, and special event invitations!</p>
            </div>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn">
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-container">
          <p className="copyright">
            © {new Date().getFullYear()} Savoria Restaurant. Made with <Heart size={14} className="heart-icon" /> All rights reserved.
          </p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
        <ArrowUp size={24} />
      </button>
    </footer>
  );
};

export default Footer;
