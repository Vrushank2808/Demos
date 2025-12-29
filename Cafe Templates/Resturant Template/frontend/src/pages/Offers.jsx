import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tag, Clock, Gift, Sparkles, Copy, Check, Percent, Calendar } from 'lucide-react';
import Button from '../components/ui/Button/Button';
import Card from '../components/ui/Card/Card';
import { contentAPI } from '../services/api';
import './Offers.css';

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState(null);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const response = await contentAPI.getOffers();
        setOffers(response.data || []);
      } catch (error) {
        console.error('Error fetching offers:', error);
        // Fallback data
        setOffers([
          {
            id: 1,
            title: 'Weekend Brunch Special',
            description: 'Enjoy our gourmet brunch buffet with unlimited mimosas every Saturday and Sunday',
            short_description: 'Unlimited brunch buffet with mimosas',
            image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
            code: 'BRUNCH25',
            discount_type: 'percentage',
            discount_value: 25,
            original_price: 65,
            offer_price: 48.75,
            badge: 'Weekend Special',
            is_featured: true
          },
          {
            id: 2,
            title: 'Date Night Package',
            description: 'Three-course dinner for two with a bottle of wine and complimentary dessert',
            short_description: 'Romantic dinner for two',
            image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600',
            code: 'DATE2024',
            discount_type: 'fixed',
            discount_value: 50,
            original_price: 180,
            offer_price: 130,
            badge: 'Best Value',
            is_featured: true
          },
          {
            id: 3,
            title: 'Happy Hour',
            description: 'Half-price cocktails and appetizers every weekday from 4-7 PM',
            short_description: '50% off drinks & apps',
            image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600',
            code: 'HAPPY50',
            discount_type: 'percentage',
            discount_value: 50,
            badge: 'Daily Deal'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const featuredOffers = offers.filter(o => o.is_featured);

  return (
    <div className="offers-page">
      {/* Hero Section */}
      <section className="offers-hero">
        <div className="offers-hero-background">
          <img
            src="https://images.unsplash.com/photo-1555244162-803834f70033?w=1920"
            alt="Offers"
          />
          <div className="offers-hero-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="offers-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="offers-hero-badge">
              <Sparkles size={20} />
              <span>Special Promotions</span>
            </div>
            <h1 className="offers-hero-title">
              Exclusive <span className="highlight">Offers</span> & Deals
            </h1>
            <p className="offers-hero-subtitle">
              Discover amazing deals and special packages crafted to make your
              dining experience even more memorable
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Offers */}
      {featuredOffers.length > 0 && (
        <section className="featured-offers section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-label">Limited Time</span>
              <h2 className="section-title">Featured Offers</h2>
            </motion.div>

            <div className="featured-offers-grid">
              {featuredOffers.map((offer, index) => (
                <motion.div
                  key={offer._id || offer.id}
                  className="featured-offer-card"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="featured-offer-image">
                    <img src={offer.image} alt={offer.title} />
                    {offer.badge && (
                      <span className="offer-badge">{offer.badge}</span>
                    )}
                    <div className="offer-discount">
                      {offer.discount_type === 'percentage' ? (
                        <><Percent size={18} /> {offer.discount_value}% OFF</>
                      ) : (
                        <>${offer.discount_value} OFF</>
                      )}
                    </div>
                  </div>
                  <div className="featured-offer-content">
                    <h3 className="featured-offer-title">{offer.title}</h3>
                    <p className="featured-offer-description">{offer.description}</p>

                    {offer.original_price && offer.offer_price && (
                      <div className="offer-pricing">
                        <span className="offer-price-original">${parseFloat(offer.original_price).toFixed(2)}</span>
                        <span className="offer-price-current">${parseFloat(offer.offer_price).toFixed(2)}</span>
                      </div>
                    )}

                    {offer.code && (
                      <div className="offer-code-section">
                        <span className="offer-code-label">Use Code:</span>
                        <div className="offer-code">
                          <code>{offer.code}</code>
                          <button
                            className="copy-btn"
                            onClick={() => copyCode(offer.code)}
                          >
                            {copiedCode === offer.code ? (
                              <><Check size={16} /> Copied!</>
                            ) : (
                              <><Copy size={16} /> Copy</>
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    <Button variant="primary" className="offer-cta">
                      Claim This Offer
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Offers */}
      <section className="all-offers section section-gray">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">More Savings</span>
            <h2 className="section-title">All Current Offers</h2>
          </motion.div>

          <div className="offers-grid">
            {loading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="offer-card skeleton">
                  <div className="skeleton-image"></div>
                  <div className="skeleton-content">
                    <div className="skeleton-title"></div>
                    <div className="skeleton-text"></div>
                  </div>
                </div>
              ))
            ) : (
              offers.map((offer, index) => (
                <motion.div
                  key={offer._id || offer.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="offer-card">
                    <div className="offer-card-image">
                      <img src={offer.image} alt={offer.title} />
                      {offer.badge && (
                        <span className="offer-card-badge">{offer.badge}</span>
                      )}
                    </div>
                    <div className="offer-card-content">
                      <div className="offer-card-discount">
                        <Tag size={16} />
                        {offer.discount_type === 'percentage' ? (
                          <span>{offer.discount_value}% OFF</span>
                        ) : (
                          <span>${offer.discount_value} OFF</span>
                        )}
                      </div>
                      <h3 className="offer-card-title">{offer.title}</h3>
                      <p className="offer-card-description">
                        {offer.short_description || offer.description}
                      </p>

                      {offer.code && (
                        <div className="offer-card-code">
                          <code>{offer.code}</code>
                          <button
                            className="copy-btn-small"
                            onClick={() => copyCode(offer.code)}
                            title="Copy code"
                          >
                            {copiedCode === offer.code ? <Check size={14} /> : <Copy size={14} />}
                          </button>
                        </div>
                      )}

                      <Button variant="outline" size="small" fullWidth>
                        View Details
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="offers-newsletter section">
        <div className="container">
          <motion.div
            className="newsletter-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="newsletter-content">
              <Gift size={48} className="newsletter-icon" />
              <h2 className="newsletter-title">Get Exclusive Offers</h2>
              <p className="newsletter-text">
                Subscribe to our newsletter and be the first to know about
                new offers, seasonal specials, and member-only discounts.
              </p>
              <form className="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="newsletter-input"
                />
                <Button variant="primary" type="submit">
                  Subscribe Now
                </Button>
              </form>
              <p className="newsletter-disclaimer">
                By subscribing, you agree to receive promotional emails. Unsubscribe anytime.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Terms Section */}
      <section className="offers-terms section-small">
        <div className="container">
          <div className="terms-content">
            <h3>Terms & Conditions</h3>
            <ul>
              <li>Offers cannot be combined with other promotions unless specified</li>
              <li>Valid for dine-in, takeaway, and delivery unless otherwise stated</li>
              <li>Subject to availability. Management reserves the right to modify or cancel offers</li>
              <li>Discount codes must be entered before payment</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Offers;
