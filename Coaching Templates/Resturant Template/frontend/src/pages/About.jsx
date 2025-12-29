import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Users, ChefHat, Heart, Leaf, Star, Clock, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button/Button';
import { contentAPI } from '../services/api';
import './About.css';

const About = () => {
  const [team, setTeam] = useState([]);
  const [stats, setStats] = useState([]);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);

  const values = [
    { icon: Leaf, title: 'Sustainability', description: 'We source locally and minimize waste for a greener future.' },
    { icon: Heart, title: 'Passion', description: 'Every dish is crafted with love and dedication to the craft.' },
    { icon: Star, title: 'Excellence', description: 'We strive for perfection in every aspect of our service.' },
    { icon: Users, title: 'Community', description: 'We build lasting relationships with our guests and partners.' }
  ];

  const timeline = [
    { year: '1998', title: 'The Beginning', description: 'Savoria opened its doors with a dream and 12 tables.' },
    { year: '2005', title: 'First Award', description: 'Received our first Michelin star recognition.' },
    { year: '2012', title: 'Expansion', description: 'Opened our second location and catering service.' },
    { year: '2020', title: 'Innovation', description: 'Launched delivery service and virtual cooking classes.' },
    { year: '2024', title: 'Excellence', description: 'Celebrating 25+ years of culinary excellence.' }
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teamRes, statsRes, settingsRes] = await Promise.all([
          contentAPI.getTeam(),
          contentAPI.getStats('about'),
          contentAPI.getSettings()
        ]);

        setTeam(teamRes.data || []);
        setStats(statsRes.data || []);
        setSettings(settingsRes.data || {});
      } catch (error) {
        console.error('Error fetching about data:', error);
        // Fallback team data
        setTeam([
          {
            id: 1,
            name: 'Marco Rossi',
            role: 'Executive Chef',
            image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=400&fit=crop',
            bio: 'With 20 years of culinary expertise, Chef Marco brings Italian excellence to every dish.'
          },
          {
            id: 2,
            name: 'Sophie Laurent',
            role: 'Pastry Chef',
            image: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&h=400&fit=crop',
            bio: 'Sophie creates stunning desserts that are as beautiful as they are delicious.'
          },
          {
            id: 3,
            name: 'James Chen',
            role: 'Sous Chef',
            image: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400&h=400&fit=crop',
            bio: 'James combines Asian flavors with Western techniques for unique creations.'
          },
          {
            id: 4,
            name: 'Emily Watson',
            role: 'Restaurant Manager',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
            bio: 'Emily ensures every guest has an exceptional dining experience.'
          }
        ]);
        // Fallback stats
        setStats([
          { value: '25+', label: 'Years of Excellence' },
          { value: '15', label: 'Expert Chefs' },
          { value: '50K+', label: 'Happy Guests' }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-bg">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&h=600&fit=crop"
            alt="About Savoria"
          />
          <div className="about-hero-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="hero-badge">Our Story</span>
            <h1>Crafting <span className="text-gradient">Culinary</span> Memories Since 1998</h1>
            <p>
              A journey of passion, flavor, and unforgettable experiences
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-grid">
            <motion.div
              className="story-images"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="story-image-main">
                <img
                  src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&h=500&fit=crop"
                  alt="Restaurant history"
                />
              </div>
              <div className="story-image-accent">
                <img
                  src="https://images.unsplash.com/photo-1428515613728-6b4607e44363?w=300&h=300&fit=crop"
                  alt="Kitchen"
                />
              </div>
            </motion.div>

            <motion.div
              className="story-content"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-label">Who We Are</span>
              <h2 className="section-title text-left">
                A Passion for <span className="text-gradient">Perfection</span>
              </h2>
              <p>
                {settings.about_description || `Savoria was born from a simple belief: that food has the power to bring 
                people together and create lasting memories. What started as a small family 
                restaurant has grown into a beloved destination for food lovers.`}
              </p>
              <p>
                Our philosophy centers on three pillars: exceptional ingredients, masterful
                technique, and heartfelt hospitality. Every dish tells a story, every meal
                is a celebration, and every guest becomes part of our extended family.
              </p>
              <div className="story-stats">
                {loading ? (
                  [...Array(3)].map((_, i) => (
                    <div key={i} className="stat skeleton">
                      <span className="stat-number skeleton-text"></span>
                      <span className="stat-label skeleton-text"></span>
                    </div>
                  ))
                ) : (
                  stats.slice(0, 3).map((stat, index) => (
                    <div key={index} className="stat">
                      <span className="stat-number">{stat.value}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Our Values</span>
            <h2 className="section-title">
              What <span className="text-gradient">Drives</span> Us
            </h2>
          </motion.div>

          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="value-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="value-icon">
                  <value.icon size={28} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Our Journey</span>
            <h2 className="section-title">
              Milestones Along the <span className="text-gradient">Way</span>
            </h2>
          </motion.div>

          <div className="timeline">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Our Team</span>
            <h2 className="section-title">
              Meet the <span className="text-gradient">Culinary Artists</span>
            </h2>
            <p className="section-subtitle">
              The talented individuals who make the magic happen
            </p>
          </motion.div>

          <div className="team-grid">
            {loading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="team-card skeleton">
                  <div className="team-image skeleton-image"></div>
                  <div className="team-info">
                    <div className="skeleton-title"></div>
                    <div className="skeleton-text"></div>
                    <div className="skeleton-text"></div>
                  </div>
                </div>
              ))
            ) : (
              team.map((member, index) => (
                <motion.div
                  key={member.id || member.name}
                  className="team-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="team-image">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="team-info">
                    <h3>{member.name}</h3>
                    <span className="team-role">{member.role}</span>
                    <p>{member.bio || member.description}</p>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Come Experience the {settings.restaurant_name || 'Savoria'} Difference</h2>
            <p>Reserve your table and let us create an unforgettable experience for you</p>
            <Link to="/contact">
              <Button variant="primary" size="large">Book a Table</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
