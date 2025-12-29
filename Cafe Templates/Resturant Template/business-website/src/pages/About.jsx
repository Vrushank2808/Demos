import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChefHat, Award, Heart, Clock, Users, Target, ArrowRight } from 'lucide-react';
import './About.css';

const About = () => {
    const team = [
        { name: 'Marco Romano', role: 'Executive Chef', image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400', desc: '20+ years of culinary excellence' },
        { name: 'Sarah Chen', role: 'Head Pastry Chef', image: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=400', desc: 'Award-winning dessert artist' },
        { name: 'David Miller', role: 'Sous Chef', image: 'https://images.unsplash.com/photo-1583394293214-28ez38e59bec?w=400', desc: 'Master of fusion cuisine' },
        { name: 'Emily Parker', role: 'Restaurant Manager', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400', desc: 'Ensuring exceptional service' }
    ];

    const values = [
        { icon: <Heart size={28} />, title: 'Passion', desc: 'Every dish is crafted with love and dedication' },
        { icon: <Award size={28} />, title: 'Excellence', desc: 'We strive for perfection in everything we do' },
        { icon: <Target size={28} />, title: 'Innovation', desc: 'Constantly evolving our culinary techniques' },
        { icon: <Users size={28} />, title: 'Community', desc: 'Building lasting relationships with our guests' }
    ];

    return (
        <div className="about-page">
            {/* Page Hero */}
            <section className="page-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1>About <span className="text-gradient">Savoria</span></h1>
                        <p>Discover our story, our passion, and the people behind the magic</p>
                        <div className="breadcrumb">
                            <Link to="/">Home</Link>
                            <span>/</span>
                            <span>About Us</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Story Section */}
            <section className="story-section section">
                <div className="container">
                    <div className="story-grid">
                        <motion.div
                            className="story-images"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600" alt="Restaurant" className="story-img-main" />
                            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400" alt="Dining" className="story-img-secondary" />
                        </motion.div>

                        <motion.div
                            className="story-content"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="section-badge">Our Story</span>
                            <h2>A Legacy of <span className="text-gradient">Culinary Excellence</span></h2>
                            <p>Founded in 1999, Savoria began as a dream shared by two passionate culinary artists who believed that dining should be an experience that touches all the senses.</p>
                            <p>Over 25 years, we've grown from a small neighborhood bistro to one of the city's most celebrated fine dining establishments, all while staying true to our founding principles: quality ingredients, innovative techniques, and heartfelt hospitality.</p>
                            <p>Today, Savoria continues to push boundaries while honoring tradition, creating dishes that celebrate both classic techniques and modern innovation.</p>

                            <div className="story-features">
                                <div className="story-feature">
                                    <ChefHat size={24} />
                                    <span>Award-Winning Cuisine</span>
                                </div>
                                <div className="story-feature">
                                    <Clock size={24} />
                                    <span>25+ Years of Excellence</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section section" style={{ background: 'var(--bg-cream)' }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Our Values</span>
                        <h2>What <span className="text-gradient">Drives Us</span></h2>
                        <p>The principles that guide everything we do at Savoria</p>
                    </div>

                    <div className="values-grid">
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                className="value-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="value-icon">{value.icon}</div>
                                <h3>{value.title}</h3>
                                <p>{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="team-section section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Our Team</span>
                        <h2>Meet the <span className="text-gradient">Culinary Artists</span></h2>
                        <p>The talented individuals who bring Savoria's vision to life</p>
                    </div>

                    <div className="team-grid">
                        {team.map((member, index) => (
                            <motion.div
                                key={index}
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
                                    <p>{member.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="about-cta section" style={{ background: 'var(--bg-dark)' }}>
                <div className="container">
                    <motion.div
                        className="cta-inner"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Experience the Savoria <span className="text-gradient">Difference</span></h2>
                        <p>Join us for an unforgettable dining experience</p>
                        <div className="cta-buttons">
                            <Link to="/menu" className="btn btn-primary btn-lg">
                                Explore Our Menu <ArrowRight size={20} />
                            </Link>
                            <Link to="/contact" className="btn btn-outline-white btn-lg">
                                Make a Reservation
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;
