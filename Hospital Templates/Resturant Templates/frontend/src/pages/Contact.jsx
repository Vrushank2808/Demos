import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button/Button';
import { contentAPI, contactAPI, reservationsAPI } from '../services/api';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
    type: 'reservation'
  });
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await contentAPI.getSettings();
        setSettings(response.data || {});
      } catch (error) {
        console.error('Error fetching settings:', error);
        // Fallback settings
        setSettings({
          address: '123 Gourmet Street, Food City, FC 12345',
          phone: '+1 (234) 567-890',
          email: 'hello@savoria.com',
          opening_hours: 'Mon - Fri: 10AM - 11PM, Sat - Sun: 9AM - 12AM'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      if (formData.type === 'reservation') {
        await reservationsAPI.create({
          customer_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          reservation_date: formData.date,
          reservation_time: formData.time,
          party_size: parseInt(formData.guests),
          special_requests: formData.message
        });
        setSubmitStatus({
          type: 'success',
          message: 'Reservation submitted successfully! We will confirm shortly.'
        });
      } else {
        await contactAPI.submit({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: 'General Inquiry',
          message: formData.message
        });
        setSubmitStatus({
          type: 'success',
          message: 'Message sent successfully! We will get back to you soon.'
        });
      }
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        message: '',
        type: formData.type
      });
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Parse contact info from settings
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: settings.address ? settings.address.split(',').map(s => s.trim()) : ['123 Gourmet Street', 'Food City, FC 12345']
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: [settings.phone || '+1 (234) 567-890']
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: [settings.email || 'hello@savoria.com']
    },
    {
      icon: Clock,
      title: 'Opening Hours',
      details: settings.opening_hours
        ? settings.opening_hours.split(',').map(s => s.trim())
        : ['Mon - Fri: 10AM - 11PM', 'Sat - Sun: 9AM - 12AM']
    },
  ];

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-bg">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=500&fit=crop"
            alt="Contact Us"
          />
          <div className="contact-hero-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="contact-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1>Get in <span className="text-gradient">Touch</span></h1>
            <p>We'd love to hear from you. Make a reservation or send us a message.</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <motion.div
              className="contact-form-wrapper"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="form-header">
                <h2>Make a <span className="text-gradient">Reservation</span></h2>
                <p>Fill out the form below and we'll get back to you shortly</p>
              </div>

              {submitStatus.message && (
                <motion.div
                  className={`submit-status ${submitStatus.type}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {submitStatus.type === 'success' ? (
                    <CheckCircle size={20} />
                  ) : (
                    <AlertCircle size={20} />
                  )}
                  <span>{submitStatus.message}</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-tabs">
                  <button
                    type="button"
                    className={`form-tab ${formData.type === 'reservation' ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, type: 'reservation' })}
                  >
                    <Calendar size={18} />
                    <span>Reservation</span>
                  </button>
                  <button
                    type="button"
                    className={`form-tab ${formData.type === 'message' ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, type: 'message' })}
                  >
                    <MessageCircle size={18} />
                    <span>Message</span>
                  </button>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+1 234 567 890"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                    />
                  </div>

                  {formData.type === 'reservation' && (
                    <>
                      <div className="form-group">
                        <label htmlFor="guests">Number of Guests</label>
                        <select
                          id="guests"
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          disabled={submitting}
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(n => (
                            <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="date">Preferred Date</label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          disabled={submitting}
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="time">Preferred Time</label>
                        <select
                          id="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          disabled={submitting}
                        >
                          <option value="">Select time</option>
                          {['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'].map(time => (
                            <option key={time} value={time}>{time}</option>
                          ))}
                        </select>
                      </div>
                    </>
                  )}
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message">
                    {formData.type === 'reservation' ? 'Special Requests' : 'Your Message'}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder={formData.type === 'reservation'
                      ? 'Any dietary requirements, occasion details, or special requests...'
                      : 'How can we help you?'}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={submitting}
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="large"
                  fullWidth
                  icon={<Send size={20} />}
                  disabled={submitting}
                >
                  {submitting
                    ? 'Submitting...'
                    : formData.type === 'reservation'
                      ? 'Book Table'
                      : 'Send Message'
                  }
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              className="contact-info-wrapper"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="contact-info-cards">
                {loading ? (
                  [...Array(4)].map((_, i) => (
                    <div key={i} className="info-card skeleton">
                      <div className="info-icon skeleton-icon"></div>
                      <div className="info-content">
                        <div className="skeleton-title"></div>
                        <div className="skeleton-text"></div>
                      </div>
                    </div>
                  ))
                ) : (
                  contactInfo.map((item, index) => (
                    <motion.div
                      key={item.title}
                      className="info-card"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="info-icon">
                        <item.icon size={24} />
                      </div>
                      <div className="info-content">
                        <h3>{item.title}</h3>
                        {item.details.map((detail, idx) => (
                          <p key={idx}>{detail}</p>
                        ))}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Map */}
              <div className="map-wrapper">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="300"
                  style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Restaurant Location"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
