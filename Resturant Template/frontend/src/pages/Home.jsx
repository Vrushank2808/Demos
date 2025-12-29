import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ChefHat, Star, Clock, Users, Award, ArrowRight, Utensils,
  Leaf, Heart, Calendar, Quote, MapPin, Phone, Mail
} from 'lucide-react';
import Button from '../components/ui/Button/Button';
import Card from '../components/ui/Card/Card';
import { contentAPI, menuAPI } from '../services/api';
import './Home.css';

// Icon mapping for dynamic icons
const iconMap = {
  ChefHat, Star, Clock, Users, Award, Utensils, Leaf, Heart, Calendar, MapPin, Phone, Mail
};

const Home = () => {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(true);
  const [heroSlides, setHeroSlides] = useState([]);
  const [features, setFeatures] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [stats, setStats] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [settings, setSettings] = useState({});
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [heroRes, featuresRes, menuRes, statsRes, reviewsRes, settingsRes] = await Promise.all([
          contentAPI.getHero(),
          contentAPI.getFeatures(),
          menuAPI.getAll({ featured: true }),
          contentAPI.getStats('home'),
          contentAPI.getReviews(true),
          contentAPI.getSettings()
        ]);

        setHeroSlides(heroRes.data || []);
        setFeatures(featuresRes.data || []);
        setMenuItems((menuRes.data || []).slice(0, 4));
        setStats(statsRes.data || []);
        setTestimonials(reviewsRes.data || []);
        setSettings(settingsRes.data || {});
      } catch (error) {
        console.error('Error fetching data:', error);
        // Set fallback data
        setFeatures([
          { icon: 'Leaf', title: 'Fresh Ingredients', description: 'Locally sourced, farm-to-table ingredients ensuring the highest quality.' },
          { icon: 'ChefHat', title: 'Expert Chefs', description: 'Award-winning chefs bring decades of culinary expertise.' },
          { icon: 'Heart', title: 'Made with Love', description: 'Every dish is prepared with passion and care.' },
          { icon: 'Clock', title: 'Quick Service', description: 'Efficient service without compromising on quality.' }
        ]);
        setStats([
          { icon: 'Users', value: '50', suffix: 'K+', label: 'Happy Customers' },
          { icon: 'Award', value: '25', suffix: '+', label: 'Awards Won' },
          { icon: 'ChefHat', value: '15', suffix: '+', label: 'Expert Chefs' },
          { icon: 'Clock', value: '10', suffix: '+', label: 'Years Experience' }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (heroSlides.length > 1) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [heroSlides.length]);

  const currentHero = heroSlides[currentSlide] || {
    title: 'Experience the Art of Fine Dining',
    subtitle: 'Welcome to Savoria',
    description: 'Embark on a culinary journey where every dish tells a story.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920',
    button_text: 'Explore Menu',
    button_link: '/menu'
  };

  const getIcon = (iconName, size = 24) => {
    const IconComponent = iconMap[iconName] || Star;
    return <IconComponent size={size} aria-hidden="true" />;
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" aria-labelledby="hero-heading">
        <motion.div className="hero-background" style={{ y: heroY }}>
          <img
            src={currentHero.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920'}
            alt="Elegant restaurant interior"
            className="hero-image"
            loading="eager"
            fetchPriority="high"
            width="1920"
            height="1080"
          />
          <div className="hero-overlay" aria-hidden="true"></div>
        </motion.div>

        <motion.div className="hero-content container" style={{ opacity: heroOpacity }}>
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Star size={16} fill="currentColor" aria-hidden="true" />
            <span>{currentHero.subtitle || 'Award Winning Restaurant'}</span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            key={currentSlide}
          >
            {currentHero.title?.includes('Fine Dining') ? (
              <>Experience the Art of<span className="hero-highlight"> Fine Dining</span></>
            ) : (
              currentHero.title
            )}
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {currentHero.description || 'Embark on a culinary journey where every dish tells a story. Fresh ingredients, passionate chefs, and unforgettable flavors await you.'}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to={currentHero.button_link || '/menu'}>
              <Button variant="primary" size="large" icon={<Utensils size={20} />}>
                {currentHero.button_text || 'Explore Menu'}
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline-white" size="large" icon={<Calendar size={20} />}>
                Book a Table
              </Button>
            </Link>
          </motion.div>

          {heroSlides.length > 1 && (
            <div className="hero-dots" role="tablist" aria-label="Hero slides">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                  role="tab"
                  aria-selected={index === currentSlide}
                  aria-label={`Slide ${index + 1} of ${heroSlides.length}`}
                />
              ))}
            </div>
          )}

          <motion.div
            className="hero-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            role="list"
            aria-label="Restaurant information"
          >
            <div className="hero-info-item" role="listitem">
              <Clock size={18} aria-hidden="true" />
              <span>Open Daily 11AM - 11PM</span>
            </div>
            <div className="hero-info-item" role="listitem">
              <MapPin size={18} aria-hidden="true" />
              <span>{settings.address?.split(',')[0] || 'Downtown Location'}</span>
            </div>
            <div className="hero-info-item" role="listitem">
              <Phone size={18} aria-hidden="true" />
              <span>{settings.phone || '+1 234 567 890'}</span>
            </div>
          </motion.div>
        </motion.div>

        <div className="hero-scroll">
          <motion.div
            className="scroll-indicator"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <span>Scroll to explore</span>
            <div className="scroll-line"></div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section" aria-labelledby="features-heading">
        <div className="container">
          <h2 id="features-heading" className="sr-only">Why Choose Us</h2>
          <motion.div
            className="features-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            role="list"
          >
            {features.map((feature, index) => (
              <motion.article
                key={feature.id || index}
                className="feature-card"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 }
                }}
                role="listitem"
              >
                <div className="feature-icon" aria-hidden="true">
                  {getIcon(feature.icon, 28)}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-preview section">
        <div className="container">
          <div className="about-preview-grid">
            <motion.div
              className="about-preview-images"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="about-image-main">
                <img
                  src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&h=400&fit=crop"
                  alt="Chef preparing food"
                />
              </div>
              <div className="about-image-secondary">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop"
                  alt="Restaurant ambiance"
                />
              </div>
              <div className="about-experience-badge">
                <span className="experience-number">{stats.find(s => s.label?.includes('Years'))?.value || '10'}+</span>
                <span className="experience-text">Years of Excellence</span>
              </div>
            </motion.div>

            <motion.div
              className="about-preview-content"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-label">Our Story</span>
              <h2 className="section-title">
                A Legacy of Culinary <span className="highlight">Excellence</span>
              </h2>
              <p className="about-preview-text">
                {settings.description || `Founded with a passion for exceptional cuisine, Savoria has been serving unforgettable dining experiences for over a decade. Our commitment to quality ingredients, innovative recipes, and warm hospitality has made us a beloved destination for food enthusiasts.`}
              </p>
              <p className="about-preview-text">
                Every dish that leaves our kitchen carries the essence of tradition blended with modern culinary artistry, creating memories that last a lifetime.
              </p>

              <div className="about-preview-stats">
                {stats.slice(0, 4).map((stat, index) => (
                  <div key={stat.id || index} className="stat-item">
                    <div className="stat-icon">{getIcon(stat.icon, 24)}</div>
                    <div className="stat-info">
                      <span className="stat-value">{stat.value}{stat.suffix}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/about">
                <Button variant="primary" icon={<ArrowRight size={18} />} iconPosition="right">
                  Discover More
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Preview Section */}
      <section className="menu-preview section section-dark">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Our Menu</span>
            <h2 className="section-title">
              Signature <span className="highlight">Dishes</span>
            </h2>
            <p className="section-subtitle">
              Discover our chef's carefully crafted selections, made with the finest ingredients
            </p>
          </motion.div>

          <motion.div
            className="menu-preview-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
          >
            {menuItems.length > 0 ? menuItems.map((item, index) => (
              <motion.div
                key={item._id || item.id || index}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                <Card variant="menu" className="menu-card">
                  <div className="menu-card-image">
                    <img src={item.image} alt={item.name} />
                    {item.is_bestseller && <span className="menu-badge bestseller">Best Seller</span>}
                    {item.is_new && <span className="menu-badge new">New</span>}
                    {item.original_price && (
                      <span className="menu-badge sale">Sale</span>
                    )}
                  </div>
                  <div className="menu-card-content">
                    <div className="menu-card-header">
                      <span className="menu-category">{item.category_name}</span>
                      <div className="menu-rating">
                        <Star size={14} fill="currentColor" />
                        <span>{item.rating}</span>
                      </div>
                    </div>
                    <h3 className="menu-card-title">{item.name}</h3>
                    <p className="menu-card-description">{item.description}</p>
                    <div className="menu-card-footer">
                      <div className="menu-price">
                        <span className="price-current">${parseFloat(item.price).toFixed(2)}</span>
                        {item.original_price && (
                          <span className="price-original">${parseFloat(item.original_price).toFixed(2)}</span>
                        )}
                      </div>
                      <span className="menu-prep-time">
                        <Clock size={14} />
                        {item.prep_time || '20 min'}
                      </span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )) : (
              // Fallback menu items
              [1, 2, 3, 4].map((i) => (
                <motion.div key={i} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                  <Card variant="menu" className="menu-card skeleton">
                    <div className="menu-card-image skeleton-image"></div>
                    <div className="menu-card-content">
                      <div className="skeleton-text"></div>
                      <div className="skeleton-text short"></div>
                    </div>
                  </Card>
                </motion.div>
              ))
            )}
          </motion.div>

          <motion.div
            className="menu-preview-cta"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/menu">
              <Button variant="primary" size="large" icon={<ArrowRight size={18} />} iconPosition="right">
                View Full Menu
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Testimonials</span>
            <h2 className="section-title">
              What Our Guests <span className="highlight">Say</span>
            </h2>
          </motion.div>

          <motion.div
            className="testimonials-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
          >
            {testimonials.length > 0 ? testimonials.slice(0, 3).map((testimonial, index) => (
              <motion.div
                key={testimonial._id || testimonial.id || index}
                className="testimonial-card"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                <Quote className="testimonial-quote-icon" size={32} />
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-content">{testimonial.comment}</p>
                <div className="testimonial-author">
                  <img src={testimonial.customer_avatar} alt={testimonial.customer_name} />
                  <div className="testimonial-author-info">
                    <h4>{testimonial.customer_name}</h4>
                    <span>Verified Guest</span>
                  </div>
                </div>
              </motion.div>
            )) : (
              // Fallback testimonials
              [
                { name: 'Sarah Johnson', content: 'Absolutely incredible dining experience!', rating: 5, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
                { name: 'Michael Chen', content: 'One of the best restaurants in the city.', rating: 5, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
                { name: 'Emily Davis', content: 'My family\'s favorite place for dinners.', rating: 5, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100' }
              ].map((t, i) => (
                <motion.div key={i} className="testimonial-card" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                  <Quote className="testimonial-quote-icon" size={32} />
                  <div className="testimonial-rating">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="testimonial-content">{t.content}</p>
                  <div className="testimonial-author">
                    <img src={t.image} alt={t.name} />
                    <div className="testimonial-author-info">
                      <h4>{t.name}</h4>
                      <span>Verified Guest</span>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-background">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920"
            alt="Restaurant"
          />
          <div className="cta-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="cta-title">Ready for an Unforgettable Experience?</h2>
            <p className="cta-text">
              Reserve your table today and let us create magical moments for you and your loved ones.
            </p>
            <div className="cta-actions">
              <Link to="/contact">
                <Button variant="primary" size="large" icon={<Calendar size={20} />}>
                  Reserve a Table
                </Button>
              </Link>
              <a href={`tel:${settings.phone || '+1234567890'}`}>
                <Button variant="outline-white" size="large" icon={<Phone size={20} />}>
                  {settings.phone || 'Call Us Now'}
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
