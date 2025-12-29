import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Search, Filter, Star, Clock, Flame, Leaf, X, ShoppingCart } from 'lucide-react';
import Card from '../components/ui/Card/Card';
import Button from '../components/ui/Button/Button';
import { menuAPI } from '../services/api';
import './Menu.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, menuRes] = await Promise.all([
          menuAPI.getCategories(),
          menuAPI.getAll()
        ]);

        const cats = [
          { id: 'all', name: 'All Items', count: menuRes.data?.length || 0 },
          ...(categoriesRes.data || []).map(cat => ({
            id: cat.id,
            name: cat.name,
            count: cat.item_count || 0
          }))
        ];

        setCategories(cats);
        setMenuItems(menuRes.data || []);
        setFilteredItems(menuRes.data || []);
      } catch (error) {
        console.error('Error fetching menu:', error);
        // Fallback data
        setCategories([
          { id: 'all', name: 'All Items', count: 0 },
          { id: 1, name: 'Appetizers', count: 0 },
          { id: 2, name: 'Main Courses', count: 0 },
          { id: 3, name: 'Desserts', count: 0 },
          { id: 4, name: 'Beverages', count: 0 }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter items when category or search changes
  useEffect(() => {
    let filtered = [...menuItems];

    // Category filter
    if (activeCategory !== 'all') {
      filtered = filtered.filter(item => item.category_id === activeCategory);
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query)
      );
    }

    setFilteredItems(filtered);
  }, [activeCategory, searchQuery, menuItems]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
  };

  return (
    <div className="menu-page">
      {/* Hero Section */}
      <section className="menu-hero">
        <div className="menu-hero-background">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920"
            alt="Menu"
          />
          <div className="menu-hero-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="menu-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="menu-hero-title">Our Menu</h1>
            <p className="menu-hero-subtitle">
              Discover our carefully crafted selection of dishes, prepared with
              the finest ingredients and culinary expertise
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="menu-content section">
        <div className="container">
          {/* Search and Filters */}
          <div className="menu-controls">
            <div className="menu-search">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button className="search-clear" onClick={() => setSearchQuery('')}>
                  <X size={16} />
                </button>
              )}
            </div>
            <button
              className={`filter-toggle ${showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={20} />
              <span>Filters</span>
            </button>
          </div>

          {/* Categories */}
          <div className="menu-categories">
            {categories.map((category) => (
              <button
                key={category._id || category.id}
                className={`category-btn ${activeCategory === (category._id || category.id) ? 'active' : ''}`}
                onClick={() => handleCategoryChange(category._id || category.id)}
              >
                <span className="category-name">{category.name}</span>
                <span className="category-count">{category.count}</span>
              </button>
            ))}
          </div>

          {/* Results Info */}
          <div className="menu-results-info">
            <span className="results-count">
              {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'} found
            </span>
            {searchQuery && (
              <span className="search-query">
                for "{searchQuery}"
              </span>
            )}
          </div>

          {/* Menu Grid */}
          <motion.div
            className="menu-grid"
            layout
          >
            <AnimatePresence mode="popLayout">
              {loading ? (
                // Skeleton loading
                [...Array(8)].map((_, i) => (
                  <motion.div
                    key={`skeleton-${i}`}
                    className="menu-item-card skeleton"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="skeleton-image"></div>
                    <div className="skeleton-content">
                      <div className="skeleton-title"></div>
                      <div className="skeleton-text"></div>
                      <div className="skeleton-price"></div>
                    </div>
                  </motion.div>
                ))
              ) : filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <motion.div
                    key={item._id || item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card variant="menu" className="menu-item-card">
                      <div className="menu-item-image">
                        <img src={item.image} alt={item.name} />
                        <div className="menu-item-badges">
                          {item.is_new && <span className="badge new">New</span>}
                          {item.is_bestseller && <span className="badge bestseller">Best Seller</span>}
                          {item.is_spicy && <span className="badge spicy"><Flame size={12} /> Spicy</span>}
                          {item.is_vegetarian && <span className="badge veggie"><Leaf size={12} /> Veggie</span>}
                          {item.original_price && <span className="badge sale">Sale</span>}
                        </div>
                        <button className="quick-add-btn">
                          <ShoppingCart size={18} />
                          <span>Add to Order</span>
                        </button>
                      </div>
                      <div className="menu-item-content">
                        <div className="menu-item-header">
                          <span className="menu-item-category">{item.category_name}</span>
                          <div className="menu-item-rating">
                            <Star size={14} fill="currentColor" />
                            <span>{item.rating}</span>
                            {item.review_count && <span className="review-count">({item.review_count})</span>}
                          </div>
                        </div>
                        <h3 className="menu-item-title">{item.name}</h3>
                        <p className="menu-item-description">{item.description}</p>
                        <div className="menu-item-footer">
                          <div className="menu-item-price">
                            <span className="price-current">${parseFloat(item.price).toFixed(2)}</span>
                            {item.original_price && (
                              <span className="price-original">${parseFloat(item.original_price).toFixed(2)}</span>
                            )}
                          </div>
                          <div className="menu-item-meta">
                            {item.prep_time && (
                              <span className="prep-time">
                                <Clock size={14} />
                                {item.prep_time}
                              </span>
                            )}
                            {item.calories && (
                              <span className="calories">{item.calories} cal</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  className="no-results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="no-results-content">
                    <Search size={48} />
                    <h3>No dishes found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('all');
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Special Section */}
      <section className="menu-special section">
        <div className="container">
          <div className="special-card">
            <div className="special-content">
              <span className="special-label">Chef's Special</span>
              <h2 className="special-title">Today's Recommendation</h2>
              <p className="special-description">
                Ask our staff about today's special creation by our Executive Chef.
                Fresh ingredients, unique flavors, and limited availability make this
                a must-try experience.
              </p>
              <Button variant="primary">
                Ask About Today's Special
              </Button>
            </div>
            <div className="special-image">
              <img
                src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600"
                alt="Chef's Special"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Menu;
