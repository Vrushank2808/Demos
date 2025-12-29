import { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Mail,
  Phone,
  Star,
  Gift,
  TrendingUp,
  Calendar,
  MoreVertical,
  UserPlus,
  ChevronDown
} from 'lucide-react';
import './Customers.css';

const Customers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All Customers', count: 1248 },
    { id: 'vip', name: 'VIP', count: 86 },
    { id: 'regular', name: 'Regular', count: 542 },
    { id: 'new', name: 'New', count: 128 }
  ];

  const customers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 234 567 8901',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      status: 'vip',
      totalOrders: 47,
      totalSpent: 2840.00,
      avgOrder: 60.43,
      lastVisit: '2 days ago',
      memberSince: 'Jan 2023',
      loyaltyPoints: 2840
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.c@email.com',
      phone: '+1 234 567 8902',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      status: 'vip',
      totalOrders: 38,
      totalSpent: 2156.00,
      avgOrder: 56.74,
      lastVisit: 'Yesterday',
      memberSince: 'Mar 2023',
      loyaltyPoints: 2156
    },
    {
      id: 3,
      name: 'Emily Brown',
      email: 'emily.b@email.com',
      phone: '+1 234 567 8903',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      status: 'regular',
      totalOrders: 23,
      totalSpent: 1248.00,
      avgOrder: 54.26,
      lastVisit: '1 week ago',
      memberSince: 'Jun 2023',
      loyaltyPoints: 1248
    },
    {
      id: 4,
      name: 'David Wilson',
      email: 'david.w@email.com',
      phone: '+1 234 567 8904',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      status: 'regular',
      totalOrders: 15,
      totalSpent: 856.00,
      avgOrder: 57.07,
      lastVisit: '3 days ago',
      memberSince: 'Aug 2023',
      loyaltyPoints: 856
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      email: 'lisa.t@email.com',
      phone: '+1 234 567 8905',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
      status: 'new',
      totalOrders: 3,
      totalSpent: 145.00,
      avgOrder: 48.33,
      lastVisit: 'Today',
      memberSince: 'Dec 2024',
      loyaltyPoints: 145
    },
    {
      id: 6,
      name: 'James Rodriguez',
      email: 'james.r@email.com',
      phone: '+1 234 567 8906',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      status: 'regular',
      totalOrders: 19,
      totalSpent: 1024.00,
      avgOrder: 53.89,
      lastVisit: '5 days ago',
      memberSince: 'Apr 2023',
      loyaltyPoints: 1024
    }
  ];

  const filteredCustomers = customers.filter(customer => {
    const matchesFilter = activeFilter === 'all' || customer.status === activeFilter;
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="customers-page">
      {/* Header */}
      <div className="customers-header">
        <div className="header-left">
          <h1>Customer Management</h1>
          <p>Manage and analyze your customer base</p>
        </div>
        <div className="header-actions">
          <button className="export-btn">
            <Download size={18} />
            Export
          </button>
          <motion.button
            className="add-customer-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <UserPlus size={18} />
            Add Customer
          </motion.button>
        </div>
      </div>

      {/* Stats */}
      <motion.div
        className="customer-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="customer-stat-card gradient-orange">
          <div className="stat-icon-wrapper">
            <UserPlus size={24} />
          </div>
          <div className="stat-info">
            <h3>1,248</h3>
            <p>Total Customers</p>
          </div>
          <span className="growth-badge">+12% this month</span>
        </div>
        <div className="customer-stat-card gradient-green">
          <div className="stat-icon-wrapper">
            <Star size={24} />
          </div>
          <div className="stat-info">
            <h3>86</h3>
            <p>VIP Members</p>
          </div>
          <span className="growth-badge">+8% this month</span>
        </div>
        <div className="customer-stat-card gradient-purple">
          <div className="stat-icon-wrapper">
            <TrendingUp size={24} />
          </div>
          <div className="stat-info">
            <h3>$54.32</h3>
            <p>Avg. Order Value</p>
          </div>
          <span className="growth-badge">+5% this month</span>
        </div>
        <div className="customer-stat-card gradient-blue">
          <div className="stat-icon-wrapper">
            <Gift size={24} />
          </div>
          <div className="stat-info">
            <h3>124,850</h3>
            <p>Loyalty Points</p>
          </div>
          <span className="growth-badge">+15% this month</span>
        </div>
      </motion.div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {filters.map(filter => (
          <button
            key={filter.id}
            className={`filter-tab ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.name}
            <span className="filter-count">{filter.count}</span>
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="customers-toolbar">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search customers by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="filter-btn">
          <Filter size={18} />
          More Filters
          <ChevronDown size={16} />
        </button>
      </div>

      {/* Customers Grid */}
      <div className="customers-grid">
        {filteredCustomers.map((customer, index) => (
          <motion.div
            key={customer.id}
            className="customer-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <div className="card-header">
              <div className="customer-avatar">
                <img src={customer.avatar} alt={customer.name} />
                <span className={`status-indicator ${customer.status}`}></span>
              </div>
              <button className="more-btn">
                <MoreVertical size={18} />
              </button>
            </div>

            <div className="customer-info">
              <h3>{customer.name}</h3>
              <span className={`customer-badge ${customer.status}`}>
                {customer.status === 'vip' && <Star size={12} />}
                {customer.status.toUpperCase()}
              </span>
            </div>

            <div className="contact-info">
              <div className="contact-row">
                <Mail size={14} />
                <span>{customer.email}</span>
              </div>
              <div className="contact-row">
                <Phone size={14} />
                <span>{customer.phone}</span>
              </div>
            </div>

            <div className="customer-stats-row">
              <div className="mini-stat">
                <span className="stat-value">{customer.totalOrders}</span>
                <span className="stat-label">Orders</span>
              </div>
              <div className="mini-stat">
                <span className="stat-value">${customer.totalSpent.toFixed(0)}</span>
                <span className="stat-label">Spent</span>
              </div>
              <div className="mini-stat">
                <span className="stat-value">{customer.loyaltyPoints}</span>
                <span className="stat-label">Points</span>
              </div>
            </div>

            <div className="card-footer">
              <div className="footer-info">
                <Calendar size={14} />
                <span>Last visit: {customer.lastVisit}</span>
              </div>
              <button className="view-profile-btn">View Profile</button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <span className="page-info">Showing 1-6 of 1,248 customers</span>
        <div className="page-buttons">
          <button className="page-btn" disabled>Previous</button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
          <button className="page-btn">...</button>
          <button className="page-btn">208</button>
          <button className="page-btn">Next</button>
        </div>
      </div>
    </div>
  );
};

export default Customers;
