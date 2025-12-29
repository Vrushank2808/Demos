import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  Star,
  Image,
  DollarSign,
  TrendingUp,
  Eye,
  EyeOff,
  ChevronDown
} from 'lucide-react';
import './MenuManagement.css';

const MenuManagement = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);

  const categories = [
    { id: 'all', name: 'All Items', count: 48 },
    { id: 'appetizers', name: 'Appetizers', count: 12 },
    { id: 'mains', name: 'Main Courses', count: 18 },
    { id: 'desserts', name: 'Desserts', count: 8 },
    { id: 'drinks', name: 'Beverages', count: 10 }
  ];

  const menuItems = [
    {
      id: 1,
      name: 'Truffle Risotto',
      category: 'mains',
      price: 32.00,
      cost: 12.50,
      margin: 61,
      rating: 4.9,
      orders: 156,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=100'
    },
    {
      id: 2,
      name: 'Lobster Bisque',
      category: 'appetizers',
      price: 18.00,
      cost: 6.00,
      margin: 67,
      rating: 4.8,
      orders: 142,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=100'
    },
    {
      id: 3,
      name: 'Wagyu Steak',
      category: 'mains',
      price: 68.00,
      cost: 28.00,
      margin: 59,
      rating: 4.9,
      orders: 89,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=100'
    },
    {
      id: 4,
      name: 'Crème Brûlée',
      category: 'desserts',
      price: 14.00,
      cost: 4.00,
      margin: 71,
      rating: 4.7,
      orders: 203,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=100'
    },
    {
      id: 5,
      name: 'Salmon Tartare',
      category: 'appetizers',
      price: 22.00,
      cost: 9.00,
      margin: 59,
      rating: 4.6,
      orders: 98,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=100'
    },
    {
      id: 6,
      name: 'Truffle Fries',
      category: 'appetizers',
      price: 12.00,
      cost: 3.50,
      margin: 71,
      rating: 4.5,
      orders: 312,
      status: 'hidden',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=100'
    }
  ];

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleItemSelection = (id) => {
    setSelectedItems(prev =>
      prev.includes(id)
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id]
    );
  };

  const selectAllItems = () => {
    if (selectedItems.length === filteredItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(filteredItems.map(item => item.id));
    }
  };

  return (
    <div className="menu-management">
      {/* Header */}
      <div className="menu-header">
        <div className="header-left">
          <h1>Menu Management</h1>
          <p>Manage your restaurant menu items</p>
        </div>
        <motion.button
          className="add-item-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={20} />
          Add New Item
        </motion.button>
      </div>

      {/* Stats Row */}
      <motion.div
        className="menu-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="menu-stat">
          <div className="stat-icon-small blue">
            <Image size={18} />
          </div>
          <div className="stat-details">
            <span className="stat-num">48</span>
            <span className="stat-label">Total Items</span>
          </div>
        </div>
        <div className="menu-stat">
          <div className="stat-icon-small green">
            <Eye size={18} />
          </div>
          <div className="stat-details">
            <span className="stat-num">45</span>
            <span className="stat-label">Active</span>
          </div>
        </div>
        <div className="menu-stat">
          <div className="stat-icon-small yellow">
            <EyeOff size={18} />
          </div>
          <div className="stat-details">
            <span className="stat-num">3</span>
            <span className="stat-label">Hidden</span>
          </div>
        </div>
        <div className="menu-stat">
          <div className="stat-icon-small orange">
            <DollarSign size={18} />
          </div>
          <div className="stat-details">
            <span className="stat-num">64%</span>
            <span className="stat-label">Avg Margin</span>
          </div>
        </div>
        <div className="menu-stat">
          <div className="stat-icon-small purple">
            <TrendingUp size={18} />
          </div>
          <div className="stat-details">
            <span className="stat-num">$28.50</span>
            <span className="stat-label">Avg Price</span>
          </div>
        </div>
      </motion.div>

      {/* Category Tabs */}
      <div className="category-tabs">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.name}
            <span className="cat-count">{cat.count}</span>
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="menu-toolbar">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search menu items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="toolbar-actions">
          <button className="toolbar-btn">
            <Filter size={18} />
            Filter
            <ChevronDown size={16} />
          </button>
          {selectedItems.length > 0 && (
            <motion.div
              className="bulk-actions"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span>{selectedItems.length} selected</span>
              <button className="bulk-btn delete">
                <Trash2 size={16} />
                Delete
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Menu Items Table */}
      <motion.div
        className="menu-table-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <table className="menu-table">
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={selectedItems.length === filteredItems.length && filteredItems.length > 0}
                  onChange={selectAllItems}
                />
              </th>
              <th>Item</th>
              <th>Category</th>
              <th>Price</th>
              <th>Cost</th>
              <th>Margin</th>
              <th>Rating</th>
              <th>Orders</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item, index) => (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <td>
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => toggleItemSelection(item.id)}
                  />
                </td>
                <td>
                  <div className="item-cell">
                    <img src={item.image} alt={item.name} />
                    <span className="item-name">{item.name}</span>
                  </div>
                </td>
                <td>
                  <span className={`category-badge ${item.category}`}>
                    {item.category}
                  </span>
                </td>
                <td className="price-cell">${item.price.toFixed(2)}</td>
                <td className="cost-cell">${item.cost.toFixed(2)}</td>
                <td>
                  <div className="margin-bar">
                    <div
                      className="margin-fill"
                      style={{ width: `${item.margin}%` }}
                    ></div>
                    <span>{item.margin}%</span>
                  </div>
                </td>
                <td>
                  <div className="rating-cell">
                    <Star size={14} fill="var(--primary-gold)" stroke="var(--primary-gold)" />
                    {item.rating}
                  </div>
                </td>
                <td className="orders-cell">{item.orders}</td>
                <td>
                  <span className={`status-pill ${item.status}`}>
                    {item.status === 'active' ? 'Active' : 'Hidden'}
                  </span>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="action-btn edit">
                      <Edit2 size={16} />
                    </button>
                    <button className="action-btn delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Pagination */}
      <div className="table-pagination">
        <span className="page-info">Showing 1-6 of 48 items</span>
        <div className="page-btns">
          <button className="page-btn" disabled>Previous</button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
          <button className="page-btn">...</button>
          <button className="page-btn">8</button>
          <button className="page-btn">Next</button>
        </div>
      </div>

      {/* Add Item Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <motion.div
            className="modal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Add New Menu Item</h2>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>Menu item form will be implemented here.</p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="btn btn-primary">Save Item</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default MenuManagement;
