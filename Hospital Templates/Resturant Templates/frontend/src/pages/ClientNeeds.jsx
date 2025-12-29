import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  UtensilsCrossed, Users, Cake, Wine, Truck, Heart,
  Check, ArrowRight, Calendar, Phone, Star, ChefHat
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button/Button';
import Card from '../components/ui/Card/Card';
import { contentAPI } from '../services/api';
import './ClientNeeds.css';

// Icon mapping for dynamic icons
const iconMap = {
  UtensilsCrossed, Users, Cake, Wine, Truck, Heart, ChefHat, Star, Calendar, Phone
};

const ClientNeeds = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const servicesRes = await contentAPI.getServices();

        setServices(servicesRes.data || []);
      } catch (error) {
        console.error('Error fetching services:', error);
        // Fallback data
        setServices([
          {
            id: 1,
            icon: 'UtensilsCrossed',
            title: 'Fine Dining Experience',
            description: 'Immerse yourself in an unforgettable culinary journey with our signature tasting menu',
            features: ['7-course tasting menu', 'Wine pairing available', 'Private dining rooms', 'Personalized service'],
            price_range: '$$$',
            image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600'
          },
          {
            id: 2,
            icon: 'Cake',
            title: 'Private Events & Celebrations',
            description: 'From intimate gatherings to grand celebrations, we create memorable experiences',
            features: ['Birthday celebrations', 'Anniversary dinners', 'Corporate events', 'Custom menus'],
            price_range: '$$-$$$',
            image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600'
          },
          {
            id: 3,
            icon: 'Truck',
            title: 'Catering Services',
            description: 'Bring the Savoria experience to your location with our premium catering',
            features: ['Full-service catering', 'Drop-off catering', 'On-site chefs', 'Equipment rental'],
            price_range: '$$-$$$',
            image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600'
          },
          {
            id: 4,
            icon: 'Wine',
            title: 'Wine Tasting Events',
            description: 'Explore our curated wine collection with expert sommelier guidance',
            features: ['Monthly wine events', 'Food pairings', 'Private tastings', 'Wine club membership'],
            price_range: '$$',
            image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getIcon = (iconName, size = 32) => {
    const IconComponent = iconMap[iconName] || Star;
    return <IconComponent size={size} />;
  };

  return (
    <div className="client-needs-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="services-hero-background">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920"
            alt="Services"
          />
          <div className="services-hero-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="services-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="services-hero-label">What We Offer</span>
            <h1 className="services-hero-title">
              Services Tailored to <span className="highlight">Your Needs</span>
            </h1>
            <p className="services-hero-subtitle">
              From intimate dinners to grand celebrations, we offer a range of services
              designed to create unforgettable culinary experiences
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-section section">
        <div className="container">
          <div className="services-grid">
            {loading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="service-card skeleton">
                  <div className="skeleton-image"></div>
                  <div className="skeleton-content">
                    <div className="skeleton-title"></div>
                    <div className="skeleton-text"></div>
                  </div>
                </div>
              ))
            ) : (
              services.map((service, index) => (
                <motion.div
                  key={service._id || service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="service-card">
                    <div className="service-card-image">
                      <img src={service.image} alt={service.title} />
                      <div className="service-card-overlay">
                        <Button variant="primary" size="small">
                          Learn More
                        </Button>
                      </div>
                      {service.price_range && (
                        <span className="service-price-badge">{service.price_range}</span>
                      )}
                    </div>
                    <div className="service-card-content">
                      <div className="service-card-icon">
                        {getIcon(service.icon, 28)}
                      </div>
                      <h3 className="service-card-title">{service.title}</h3>
                      <p className="service-card-description">{service.description}</p>

                      {service.features && service.features.length > 0 && (
                        <ul className="service-features">
                          {service.features.slice(0, 4).map((feature, i) => (
                            <li key={i}>
                              <Check size={16} />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-section section section-dark">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title">The Savoria Difference</h2>
            <p className="section-subtitle">
              What sets us apart and makes every experience at Savoria exceptional
            </p>
          </motion.div>

          <div className="why-choose-grid">
            {[
              {
                icon: 'ChefHat',
                title: 'Expert Team',
                description: 'Award-winning chefs and experienced event coordinators ensure flawless execution'
              },
              {
                icon: 'Star',
                title: 'Customized Menus',
                description: 'Fully customizable menus tailored to your preferences and dietary requirements'
              },
              {
                icon: 'Heart',
                title: 'Attention to Detail',
                description: 'Every element is thoughtfully planned to create memorable moments'
              },
              {
                icon: 'Users',
                title: 'Dedicated Support',
                description: 'Personal event coordinator assigned to ensure your vision comes to life'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="why-choose-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="why-choose-icon">
                  {getIcon(item.icon, 32)}
                </div>
                <h3 className="why-choose-title">{item.title}</h3>
                <p className="why-choose-description">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section section">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">How It Works</span>
            <h2 className="section-title">Simple Process, Exceptional Results</h2>
          </motion.div>

          <div className="process-steps">
            {[
              { number: '01', title: 'Consultation', description: 'Share your vision and requirements with our team' },
              { number: '02', title: 'Planning', description: 'We create a customized proposal and menu' },
              { number: '03', title: 'Refinement', description: 'Fine-tune every detail to perfection' },
              { number: '04', title: 'Execution', description: 'Sit back and enjoy an unforgettable experience' }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="process-step"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="process-step-number">{step.number}</div>
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-description">{step.description}</p>
                {index < 3 && <div className="process-step-connector"><ArrowRight size={20} /></div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta-section">
        <div className="services-cta-background">
          <img
            src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1920"
            alt="Contact Us"
          />
          <div className="services-cta-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="services-cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="services-cta-title">Ready to Plan Your Event?</h2>
            <p className="services-cta-text">
              Let our team help you create an unforgettable experience. Contact us today
              for a personalized consultation.
            </p>
            <div className="services-cta-actions">
              <Link to="/contact">
                <Button variant="primary" size="large" icon={<Calendar size={20} />}>
                  Book Consultation
                </Button>
              </Link>
              <a href="tel:+1234567890">
                <Button variant="outline-white" size="large" icon={<Phone size={20} />}>
                  Call Us Now
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ClientNeeds;
