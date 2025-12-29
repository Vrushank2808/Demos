import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChefHat, Award, Clock, Users, Star, ArrowRight, Phone, Calendar } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import './Home.css';

const Home = () => {
    const features = [
        { icon: <ChefHat size={32} aria-hidden="true" />, title: 'Master Chefs', desc: 'Award-winning culinary experts crafting exceptional dishes' },
        { icon: <Award size={32} aria-hidden="true" />, title: 'Premium Quality', desc: 'Only the finest, freshest ingredients sourced daily' },
        { icon: <Clock size={32} aria-hidden="true" />, title: 'Fast Service', desc: 'Attentive, timely service without compromising quality' },
        { icon: <Users size={32} aria-hidden="true" />, title: 'Elegant Ambiance', desc: 'Perfect setting for any occasion' }
    ];

    const specialDishes = [
        { name: 'Grilled Salmon', price: '$28.99', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400', category: 'Seafood' },
        { name: 'Ribeye Steak', price: '$34.99', image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400', category: 'Grill' },
        { name: 'Lobster Tail', price: '$45.99', image: 'https://images.unsplash.com/photo-1553247407-23251ce81f59?w=400', category: 'Seafood' },
    ];

    const testimonials = [
        { name: 'Sarah Johnson', text: 'An absolutely amazing dining experience! The food was divine and the service impeccable.', rating: 5, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
        { name: 'Michael Chen', text: 'Best restaurant in the city. The atmosphere is perfect for special occasions.', rating: 5, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
        { name: 'Emily Davis', text: 'Every dish is a masterpiece. We keep coming back for more!', rating: 5, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100' }
    ];

    // Structured data for homepage
    const homeStructuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Savoria Restaurant - Fine Dining Experience",
        "description": "Experience exceptional fine dining at Savoria Restaurant. Award-winning chefs, premium ingredients, elegant ambiance.",
        "url": "https://savoria.com/",
        "mainEntity": {
            "@type": "Restaurant",
            "name": "Savoria Restaurant",
            "priceRange": "$$$",
            "servesCuisine": "Fine Dining"
        }
    };

    return (
        <div className="home-page">
            <SEOHead
                title="Savoria Restaurant | Fine Dining & Award-Winning Cuisine"
                description="Experience exceptional fine dining at Savoria Restaurant. Award-winning chefs, premium ingredients, elegant ambiance. Reserve your table today."
                canonicalUrl="https://savoria.com/"
                structuredData={homeStructuredData}
            />

            {/* Hero Section */}
            <section className="hero" aria-labelledby="hero-heading">
                <div className="hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920"
                        alt="Elegant restaurant interior with ambient lighting"
                        loading="eager"
                        fetchPriority="high"
                        width="1920"
                        height="1080"
                    />
                    <div className="hero-overlay" aria-hidden="true"></div>
                </div>

                <div className="container hero-content">
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="hero-badge">Welcome to Savoria</span>
                        <h1 id="hero-heading">Experience Fine <span className="text-gradient">Dining</span> at Its Best</h1>
                        <p>Indulge in culinary artistry where every dish tells a story. Our award-winning chefs create unforgettable flavors using the finest ingredients.</p>

                        <div className="hero-actions">
                            <Link to="/menu" className="btn btn-primary btn-lg">
                                Explore Menu <ArrowRight size={20} aria-hidden="true" />
                            </Link>
                            <Link to="/contact" className="btn btn-outline-white btn-lg">
                                <Calendar size={20} aria-hidden="true" /> Reserve Table
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-info-cards"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        role="list"
                        aria-label="Restaurant information"
                    >
                        <div className="info-card" role="listitem">
                            <span className="info-label">Opening Hours</span>
                            <strong>Mon-Sun: 10AM - 11PM</strong>
                        </div>
                        <div className="info-card" role="listitem">
                            <span className="info-label">Reservations</span>
                            <strong><a href="tel:+1234567890">+1 (234) 567-890</a></strong>
                        </div>
                        <div className="info-card" role="listitem">
                            <span className="info-label">Location</span>
                            <strong>123 Gourmet Street</strong>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* About Section */}
            <section className="about-section section" aria-labelledby="about-heading">
                <div className="container">
                    <div className="about-grid">
                        <motion.div
                            className="about-images"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600"
                                alt="Executive chef preparing gourmet dish"
                                className="about-img-1"
                                loading="lazy"
                                width="600"
                                height="400"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400"
                                alt="Elegant restaurant interior"
                                className="about-img-2"
                                loading="lazy"
                                width="400"
                                height="300"
                            />
                            <div className="about-badge" aria-label="25 plus years of excellence">
                                <span className="badge-number">25+</span>
                                <span className="badge-text">Years of Excellence</span>
                            </div>
                        </motion.div>

                        <motion.div
                            className="about-content"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="section-badge">Our Story</span>
                            <h2 id="about-heading">Where Passion Meets <span className="text-gradient">Perfection</span></h2>
                            <p>Founded in 1999, Savoria has been a beacon of culinary excellence, serving guests with passion and dedication. Our commitment to quality and innovation has earned us recognition as one of the finest dining establishments.</p>
                            <p>Every dish we create is a testament to our love for food and our respect for our guests. We source the finest ingredients and prepare each meal with meticulous attention to detail.</p>

                            <div className="about-stats" role="list" aria-label="Restaurant statistics">
                                <div className="stat-item" role="listitem">
                                    <span className="stat-number">50K+</span>
                                    <span className="stat-label">Happy Guests</span>
                                </div>
                                <div className="stat-item" role="listitem">
                                    <span className="stat-number">120+</span>
                                    <span className="stat-label">Menu Items</span>
                                </div>
                                <div className="stat-item" role="listitem">
                                    <span className="stat-number">15+</span>
                                    <span className="stat-label">Expert Chefs</span>
                                </div>
                            </div>

                            <Link to="/about" className="btn btn-primary">
                                Learn More <ArrowRight size={18} aria-hidden="true" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section section" style={{ background: 'var(--bg-cream)' }} aria-labelledby="features-heading">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Why Choose Us</span>
                        <h2 id="features-heading">The Savoria <span className="text-gradient">Experience</span></h2>
                        <p>We're committed to providing an exceptional dining experience that exceeds your expectations.</p>
                    </div>

                    <div className="features-grid" role="list">
                        {features.map((feature, index) => (
                            <motion.article
                                key={index}
                                className="feature-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                role="listitem"
                            >
                                <div className="feature-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.desc}</p>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Special Dishes */}
            <section className="dishes-section section" aria-labelledby="dishes-heading">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Chef's Selection</span>
                        <h2 id="dishes-heading">Our Special <span className="text-gradient">Dishes</span></h2>
                        <p>Discover our most popular dishes, crafted with love and expertise.</p>
                    </div>

                    <div className="dishes-grid" role="list">
                        {specialDishes.map((dish, index) => (
                            <motion.article
                                key={index}
                                className="dish-card"
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                role="listitem"
                            >
                                <div className="dish-image">
                                    <img
                                        src={dish.image}
                                        alt={`${dish.name} - ${dish.category}`}
                                        loading="lazy"
                                        width="400"
                                        height="300"
                                    />
                                    <span className="dish-category">{dish.category}</span>
                                </div>
                                <div className="dish-content">
                                    <h3>{dish.name}</h3>
                                    <span className="dish-price" aria-label={`Price: ${dish.price}`}>{dish.price}</span>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    <div className="text-center" style={{ marginTop: '3rem' }}>
                        <Link to="/menu" className="btn btn-primary btn-lg">
                            View Full Menu <ArrowRight size={20} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials-section section" style={{ background: 'var(--bg-cream)' }} aria-labelledby="testimonials-heading">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Testimonials</span>
                        <h2 id="testimonials-heading">What Our <span className="text-gradient">Guests Say</span></h2>
                    </div>

                    <div className="testimonials-grid" role="list">
                        {testimonials.map((t, index) => (
                            <motion.article
                                key={index}
                                className="testimonial-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                role="listitem"
                            >
                                <div className="testimonial-stars" aria-label={`${t.rating} out of 5 stars`}>
                                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="#f39c12" color="#f39c12" aria-hidden="true" />)}
                                </div>
                                <blockquote>"{t.text}"</blockquote>
                                <div className="testimonial-author">
                                    <img
                                        src={t.image}
                                        alt={`Photo of ${t.name}`}
                                        loading="lazy"
                                        width="100"
                                        height="100"
                                    />
                                    <cite>{t.name}</cite>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section" aria-labelledby="cta-heading">
                <div className="cta-bg">
                    <img
                        src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920"
                        alt="Elegant table setting"
                        loading="lazy"
                        width="1920"
                        height="600"
                    />
                    <div className="cta-overlay" aria-hidden="true"></div>
                </div>
                <div className="container cta-content">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 id="cta-heading">Ready for an Unforgettable Experience?</h2>
                        <p>Make a reservation today and let us create a memorable dining experience for you.</p>
                        <div className="cta-actions">
                            <Link to="/contact" className="btn btn-white btn-lg">Book a Table</Link>
                            <a href="tel:+1234567890" className="btn btn-outline-white btn-lg" aria-label="Call us to make a reservation">
                                <Phone size={20} aria-hidden="true" /> Call Us
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
