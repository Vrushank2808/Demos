import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Phone, Mail, MapPin, Clock, Award, Users, Star,
  BookOpen, Check, Calendar, Send, Menu, X,
  GraduationCap, TrendingUp, ChevronDown, Play
} from 'lucide-react';
import './index.css';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Custom Dropdown Component
const CustomDropdown = ({ value, onChange, options, placeholder, name }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div className="custom-dropdown" ref={dropdownRef}>
      <button
        type="button"
        className={`dropdown-trigger ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={selectedOption ? '' : 'placeholder'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown size={18} className={`dropdown-icon ${isOpen ? 'rotate' : ''}`} />
      </button>
      {isOpen && (
        <div className="dropdown-menu">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`dropdown-item ${value === option.value ? 'selected' : ''}`}
              onClick={() => {
                onChange({ target: { name, value: option.value } });
                setIsOpen(false);
              }}
            >
              {option.label}
              {value === option.value && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', phone: '', email: '', course: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const courseOptions = [
    { value: 'JEE', label: 'JEE (Mains + Advanced)' },
    { value: 'NEET', label: 'NEET Medical' },
    { value: 'Foundation', label: 'Foundation (8-10)' },
    { value: 'Crash', label: 'Crash Course' }
  ];

  const stats = [
    { icon: Users, value: '5,000+', label: 'Students Enrolled' },
    { icon: Award, value: '98%', label: 'Success Rate' },
    { icon: GraduationCap, value: '50+', label: 'Expert Faculty' },
    { icon: Star, value: '15+', label: 'Years Excellence' }
  ];

  const features = [
    { icon: BookOpen, title: 'Structured Curriculum', desc: 'Scientifically designed course material covering all competitive exam patterns' },
    { icon: Award, title: 'Expert Faculty', desc: 'Learn from IITians and medical professionals with 15+ years experience' },
    { icon: TrendingUp, title: 'AI Analytics', desc: 'Weekly tests with AI-driven performance tracking and improvement strategies' },
    { icon: Users, title: 'Small Batches', desc: 'Limited students per batch ensuring personalized attention' }
  ];

  const courses = [
    { name: 'JEE Mains + Advanced', price: '₹1,50,000', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=400&q=80', tag: 'Most Popular', duration: '2 Years' },
    { name: 'NEET Medical', price: '₹1,20,000', image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=400&q=80', tag: 'High Demand', duration: '2 Years' },
    { name: 'Foundation (8-10)', price: '₹65,000', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80', tag: 'Early Start', duration: '1 Year' },
    { name: 'Crash Course', price: '₹35,000', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=400&q=80', tag: 'Intensive', duration: '6 Months' }
  ];

  const testimonials = [
    { name: 'Arjun Patel', text: 'Got AIR 127 in JEE Advanced! The faculty here is exceptional and the study material is top-notch.', rating: 5, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80', rank: 'AIR 127' },
    { name: 'Priya Sharma', text: 'Cleared NEET with 680+ score. The biology faculty made complex concepts so easy to understand.', rating: 5, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80', rank: 'NEET 685' },
    { name: 'Rahul Verma', text: 'From average student to IIT Bombay. EduPrime transformed my approach to learning completely.', rating: 5, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80', rank: 'IIT Bombay' }
  ];

  return (
    <div className="landing-page">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="top-bar-info">
            <a href="tel:+919876543210">
              <Phone size={14} />
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:info@eduprime.edu">
              <Mail size={14} />
              <span>info@eduprime.edu</span>
            </a>
            <span className="top-bar-location">
              <MapPin size={14} />
              <span>123 Education Lane, Tech City</span>
            </span>
          </div>
          <div className="top-bar-social">
            <a href="#" aria-label="Facebook">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
            </a>
            <a href="#" aria-label="YouTube">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-content">
          <a href="#" className="logo">
            <div className="logo-icon">
              <GraduationCap size={22} />
            </div>
            <span>EduPrime</span>
          </a>

          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>Why Us</a>
            <a href="#courses" onClick={() => setMobileMenuOpen(false)}>Courses</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
            <a href="#booking" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </div>

          <div className="nav-actions">
            <a href="#booking" className="btn btn-primary">Enroll Now</a>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        className="hero"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <div className="hero-background">
          <div className="hero-shape shape-1"></div>
          <div className="hero-shape shape-2"></div>
        </div>
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <motion.span className="hero-badge" variants={fadeInUp}>
                <Star size={16} fill="currentColor" />
                Admissions Open 2025-26
              </motion.span>
              <motion.h1 className="hero-title" variants={fadeInUp}>
                Shape Your Future with <span className="text-gradient">Expert Guidance</span>
              </motion.h1>
              <motion.p className="hero-description" variants={fadeInUp}>
                Premier coaching for JEE, NEET, and Foundation courses. Join 5000+ successful students who transformed their dreams into reality.
              </motion.p>
              <motion.div className="hero-actions" variants={fadeInUp}>
                <a href="#booking" className="btn btn-primary btn-lg">
                  <Calendar size={20} />
                  Book Free Demo
                </a>
                <button className="btn btn-outline btn-lg">
                  <Play size={20} />
                  Watch Video
                </button>
              </motion.div>
            </div>
            <motion.div className="hero-image" variants={fadeInUp}>
              <img
                src="/hero-students.jpg"
                alt="Students studying together"
              />
              <div className="hero-stats-card">
                <div className="stats-card-icon">
                  <Award size={24} />
                </div>
                <div>
                  <p className="stats-card-value">98%</p>
                  <p className="stats-card-label">Success Rate</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        className="stats-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div key={index} className="stat-card" variants={fadeInUp}>
                <div className="stat-icon">
                  <stat.icon size={28} />
                </div>
                <h3 className="stat-value">{stat.value}</h3>
                <p className="stat-label">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="features-section"
        id="features"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <div className="container">
          <motion.div className="section-header" variants={fadeInUp}>
            <span className="section-badge">Why Choose Us</span>
            <h2 className="section-title">Excellence in Every Aspect</h2>
            <p className="section-description">
              We don't just teach; we mentor. Our holistic approach ensures every student gets the support they need.
            </p>
          </motion.div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div key={index} className="feature-card" variants={fadeInUp}>
                <div className="feature-icon">
                  <feature.icon size={28} />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Courses Section */}
      <motion.section
        className="courses-section"
        id="courses"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <div className="container">
          <motion.div className="section-header" variants={fadeInUp}>
            <span className="section-badge">Our Programs</span>
            <h2 className="section-title">Courses for Success</h2>
            <p className="section-description">
              Choose from our comprehensive range of programs tailored to help you achieve your academic goals.
            </p>
          </motion.div>
          <div className="courses-grid">
            {courses.map((course, index) => (
              <motion.article key={index} className="course-card" variants={fadeInUp}>
                <div className="course-image">
                  <img src={course.image} alt={course.name} loading="lazy" />
                  <span className="course-badge">{course.tag}</span>
                </div>
                <div className="course-content">
                  <h3 className="course-title">{course.name}</h3>
                  <p className="course-duration">
                    <Clock size={16} />
                    {course.duration} Program
                  </p>
                  <div className="course-footer">
                    <div className="course-price">
                      <span className="price">{course.price}</span>
                      <span className="period">/year</span>
                    </div>
                    <a href="#booking" className="btn btn-outline btn-sm">Enroll</a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        className="testimonials-section"
        id="testimonials"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <div className="container">
          <motion.div className="section-header" variants={fadeInUp}>
            <span className="section-badge">Success Stories</span>
            <h2 className="section-title">What Our Toppers Say</h2>
          </motion.div>
          <div className="testimonials-grid">
            {testimonials.map((t, index) => (
              <motion.article key={index} className="testimonial-card" variants={fadeInUp}>
                <div className="testimonial-rating">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <p className="testimonial-content">"{t.text}"</p>
                <div className="testimonial-author">
                  <img src={t.image} alt={t.name} />
                  <div>
                    <h4 className="author-name">{t.name}</h4>
                    <span className="author-rank">{t.rank}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Results Banner */}
      <section className="results-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-badge light">2024 Results</span>
            <h2 className="section-title light">Our Students, Our Pride</h2>
          </motion.div>
          <div className="results-grid">
            {[
              { value: '127', label: 'IIT Selections' },
              { value: '89', label: 'Top 1000 NEET' },
              { value: '45', label: 'Under 100 AIR' },
              { value: '98%', label: 'Selection Rate' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="result-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="result-value">{stat.value}</span>
                <span className="result-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="booking-section" id="booking">
        <div className="container">
          <div className="booking-wrapper">
            <motion.div
              className="booking-info"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-badge">Limited Seats</span>
              <h2 className="booking-title">Ready to Transform Your Future?</h2>
              <p className="booking-description">
                Seats are filling fast for the upcoming batch. Register now and get a free counseling session worth ₹2,000 plus an exclusive study material kit.
              </p>
              <div className="contact-list">
                <div className="contact-item">
                  <div className="contact-icon">
                    <Phone size={20} />
                  </div>
                  <div>
                    <strong>Call Us</strong>
                    <span>+91 98765 43210</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <strong>Email Us</strong>
                    <span>admissions@eduprime.edu</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <strong>Visit Us</strong>
                    <span>123 Education Lane, Tech City</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <Clock size={20} />
                  </div>
                  <div>
                    <strong>Timings</strong>
                    <span>Mon - Sat: 9AM - 7PM</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="booking-form-wrapper"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {submitted ? (
                <div className="booking-form form-success">
                  <div className="success-icon">
                    <Check size={40} />
                  </div>
                  <h3>Thank You!</h3>
                  <p>We'll contact you within 24 hours to schedule your free demo.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="booking-form">
                  <h3 className="form-title">Request a Callback</h3>
                  <p className="form-subtitle">Fill in your details and we'll get back within 24 hours</p>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Student Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter full name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="student@example.com"
                      />
                    </div>
                    <div className="form-group">
                      <label>Course Interest *</label>
                      <CustomDropdown
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                        options={courseOptions}
                        placeholder="Select a course"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Any Questions?</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your goals or any questions..."
                      rows={4}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                    {!isSubmitting && <Send size={20} />}
                  </button>

                  <p className="form-privacy">
                    By submitting, you agree to our <a href="#">Privacy Policy</a>
                  </p>
                </form>
              )}
            </motion.div>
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
                  <GraduationCap size={20} />
                </div>
                <span>EduPrime</span>
              </a>
              <p>Empowering students since 2009. We transform dreams into reality through quality education and dedicated mentorship.</p>
              <div className="footer-social">
                <a href="#" aria-label="Facebook">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                </a>
                <a href="#" aria-label="Instagram">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                </a>
                <a href="#" aria-label="Twitter">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
                </a>
                <a href="#" aria-label="YouTube">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                </a>
              </div>
            </div>

            <nav className="footer-links">
              <h4>Quick Links</h4>
              <a href="#">About Us</a>
              <a href="#courses">Courses</a>
              <a href="#testimonials">Success Stories</a>
              <a href="#booking">Contact</a>
            </nav>

            <nav className="footer-links">
              <h4>Programs</h4>
              <a href="#">JEE Preparation</a>
              <a href="#">NEET Coaching</a>
              <a href="#">Foundation Course</a>
              <a href="#">Crash Courses</a>
            </nav>

            <div className="footer-hours">
              <h4>Office Hours</h4>
              <p>Monday - Saturday</p>
              <time>9:00 AM - 7:00 PM</time>
              <p>Sunday</p>
              <time>10:00 AM - 2:00 PM</time>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} EduPrime Institute. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
