import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import './Menu.css';

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const categories = [
        { id: 'all', name: 'All Items' },
        { id: 'starters', name: 'Starters' },
        { id: 'mains', name: 'Main Courses' },
        { id: 'seafood', name: 'Seafood' },
        { id: 'desserts', name: 'Desserts' },
        { id: 'beverages', name: 'Beverages' }
    ];

    const menuItems = [
        { id: 1, name: 'Bruschetta', category: 'starters', price: '$12.99', desc: 'Toasted bread with tomatoes, garlic, and basil', image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400' },
        { id: 2, name: 'Caesar Salad', category: 'starters', price: '$14.99', desc: 'Crisp romaine, parmesan, croutons', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400' },
        { id: 3, name: 'French Onion Soup', category: 'starters', price: '$11.99', desc: 'Classic soup with melted gruyère', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400' },
        { id: 4, name: 'Grilled Salmon', category: 'seafood', price: '$28.99', desc: 'Atlantic salmon with lemon butter sauce', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400', popular: true },
        { id: 5, name: 'Ribeye Steak', category: 'mains', price: '$34.99', desc: '12oz prime ribeye with herb butter', image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400', popular: true },
        { id: 6, name: 'Lobster Tail', category: 'seafood', price: '$45.99', desc: 'Butter poached Maine lobster', image: 'https://images.unsplash.com/photo-1553247407-23251ce81f59?w=400', popular: true },
        { id: 7, name: 'Chicken Parmesan', category: 'mains', price: '$24.99', desc: 'Breaded chicken with marinara and mozzarella', image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=400' },
        { id: 8, name: 'Pasta Carbonara', category: 'mains', price: '$22.99', desc: 'Spaghetti with pancetta, egg, and parmesan', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400' },
        { id: 9, name: 'Sea Bass', category: 'seafood', price: '$32.99', desc: 'Pan-seared Chilean sea bass', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400' },
        { id: 10, name: 'Tiramisu', category: 'desserts', price: '$9.99', desc: 'Classic Italian coffee dessert', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400', popular: true },
        { id: 11, name: 'Crème Brûlée', category: 'desserts', price: '$10.99', desc: 'Vanilla custard with caramelized sugar', image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400' },
        { id: 12, name: 'Chocolate Lava Cake', category: 'desserts', price: '$11.99', desc: 'Warm chocolate cake with molten center', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400' },
        { id: 13, name: 'Signature Cocktail', category: 'beverages', price: '$14.99', desc: 'Our house special blend', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400' },
        { id: 14, name: 'Premium Wine', category: 'beverages', price: '$18.99', desc: 'Glass of selected red or white', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400' },
        { id: 15, name: 'Espresso', category: 'beverages', price: '$4.99', desc: 'Rich Italian espresso', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400' }
    ];

    const filteredItems = menuItems.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.desc.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="menu-page">
            {/* Page Hero */}
            <section className="page-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1>Our <span className="text-gradient">Menu</span></h1>
                        <p>Discover our culinary creations, crafted with passion and the finest ingredients</p>
                        <div className="breadcrumb">
                            <Link to="/">Home</Link>
                            <span>/</span>
                            <span>Menu</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Menu Section */}
            <section className="menu-section section">
                <div className="container">
                    {/* Search & Filter */}
                    <div className="menu-controls">
                        <div className="search-box">
                            <Search size={20} />
                            <input
                                type="text"
                                placeholder="Search menu..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="category-tabs">
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
                                    onClick={() => setActiveCategory(cat.id)}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Menu Grid */}
                    <div className="menu-grid">
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                className="menu-item"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                layout
                            >
                                <div className="menu-item-image">
                                    <img src={item.image} alt={item.name} />
                                    {item.popular && <span className="popular-badge">Popular</span>}
                                </div>
                                <div className="menu-item-content">
                                    <div className="menu-item-header">
                                        <h3>{item.name}</h3>
                                        <span className="menu-item-price">{item.price}</span>
                                    </div>
                                    <p>{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {filteredItems.length === 0 && (
                        <div className="no-results">
                            <p>No items found matching your criteria</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Special Offer */}
            <section className="menu-offer">
                <div className="container">
                    <div className="offer-card">
                        <div className="offer-content">
                            <span className="offer-badge">Special Offer</span>
                            <h2>Chef's Tasting Menu</h2>
                            <p>Experience a 5-course journey through our finest dishes, paired with premium wines.</p>
                            <div className="offer-price">
                                <span className="original-price">$150</span>
                                <span className="sale-price">$120</span>
                                <span className="per-person">per person</span>
                            </div>
                            <Link to="/contact" className="btn btn-primary">Reserve Now</Link>
                        </div>
                        <div className="offer-image">
                            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600" alt="Tasting Menu" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Menu;
