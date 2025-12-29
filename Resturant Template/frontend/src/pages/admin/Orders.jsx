import { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  ChefHat,
  Truck,
  Phone,
  MapPin,
  ChevronDown,
  MoreHorizontal
} from 'lucide-react';
import './Orders.css';

const Orders = () => {
  const [activeStatus, setActiveStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const statuses = [
    { id: 'all', name: 'All Orders', count: 156, color: '#6B7280' },
    { id: 'pending', name: 'Pending', count: 12, color: '#F59E0B' },
    { id: 'confirmed', name: 'Confirmed', count: 8, color: '#3B82F6' },
    { id: 'preparing', name: 'Preparing', count: 15, color: '#8B5CF6' },
    { id: 'ready', name: 'Ready', count: 6, color: '#10B981' },
    { id: 'delivered', name: 'Delivered', count: 112, color: '#059669' },
    { id: 'cancelled', name: 'Cancelled', count: 3, color: '#EF4444' }
  ];

  const orders = [
    {
      id: 'ORD-2024-001',
      customer: {
        name: 'Sarah Johnson',
        phone: '+1 234 567 8901',
        address: '123 Main Street, Apt 4B'
      },
      items: [
        { name: 'Truffle Risotto', qty: 2, price: 32.00 },
        { name: 'Caesar Salad', qty: 1, price: 14.00 },
        { name: 'Red Wine', qty: 1, price: 12.00 }
      ],
      total: 90.00,
      status: 'preparing',
      type: 'delivery',
      time: '12:30 PM',
      date: 'Today'
    },
    {
      id: 'ORD-2024-002',
      customer: {
        name: 'Michael Chen',
        phone: '+1 234 567 8902',
        address: '456 Oak Avenue'
      },
      items: [
        { name: 'Wagyu Steak', qty: 1, price: 68.00 },
        { name: 'Lobster Bisque', qty: 2, price: 18.00 },
        { name: 'Crème Brûlée', qty: 2, price: 14.00 }
      ],
      total: 132.00,
      status: 'pending',
      type: 'dine-in',
      time: '1:15 PM',
      date: 'Today'
    },
    {
      id: 'ORD-2024-003',
      customer: {
        name: 'Emily Brown',
        phone: '+1 234 567 8903',
        address: '789 Pine Street'
      },
      items: [
        { name: 'Salmon Tartare', qty: 1, price: 22.00 },
        { name: 'Grilled Sea Bass', qty: 1, price: 38.00 }
      ],
      total: 60.00,
      status: 'ready',
      type: 'pickup',
      time: '12:45 PM',
      date: 'Today'
    },
    {
      id: 'ORD-2024-004',
      customer: {
        name: 'David Wilson',
        phone: '+1 234 567 8904',
        address: '321 Elm Road'
      },
      items: [
        { name: 'Mediterranean Platter', qty: 1, price: 45.00 },
        { name: 'Sparkling Water', qty: 2, price: 6.00 }
      ],
      total: 57.00,
      status: 'delivered',
      type: 'delivery',
      time: '11:30 AM',
      date: 'Today'
    },
    {
      id: 'ORD-2024-005',
      customer: {
        name: 'Lisa Thompson',
        phone: '+1 234 567 8905',
        address: '654 Maple Drive'
      },
      items: [
        { name: 'Truffle Fries', qty: 2, price: 12.00 },
        { name: 'Margherita Pizza', qty: 1, price: 18.00 },
        { name: 'Tiramisu', qty: 1, price: 12.00 }
      ],
      total: 54.00,
      status: 'confirmed',
      type: 'dine-in',
      time: '2:00 PM',
      date: 'Today'
    }
  ];

  const filteredOrders = orders.filter(order => {
    const matchesStatus = activeStatus === 'all' || order.status === activeStatus;
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <Clock size={14} />;
      case 'confirmed': return <CheckCircle size={14} />;
      case 'preparing': return <ChefHat size={14} />;
      case 'ready': return <CheckCircle size={14} />;
      case 'delivered': return <Truck size={14} />;
      case 'cancelled': return <XCircle size={14} />;
      default: return null;
    }
  };

  return (
    <div className="orders-page">
      {/* Header */}
      <div className="orders-header">
        <div className="header-left">
          <h1>Orders Management</h1>
          <p>Track and manage customer orders</p>
        </div>
        <div className="header-actions">
          <button className="export-btn">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <motion.div
        className="orders-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="order-stat-card">
          <div className="stat-icon orange">
            <Clock size={22} />
          </div>
          <div className="stat-content">
            <h3>27</h3>
            <p>Active Orders</p>
          </div>
          <span className="stat-trend positive">+12%</span>
        </div>
        <div className="order-stat-card">
          <div className="stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div className="stat-content">
            <h3>112</h3>
            <p>Completed Today</p>
          </div>
          <span className="stat-trend positive">+8%</span>
        </div>
        <div className="order-stat-card">
          <div className="stat-icon purple">
            <ChefHat size={22} />
          </div>
          <div className="stat-content">
            <h3>18 min</h3>
            <p>Avg. Prep Time</p>
          </div>
          <span className="stat-trend negative">-5%</span>
        </div>
        <div className="order-stat-card">
          <div className="stat-icon blue">
            <Truck size={22} />
          </div>
          <div className="stat-content">
            <h3>$4,832</h3>
            <p>Today's Revenue</p>
          </div>
          <span className="stat-trend positive">+15%</span>
        </div>
      </motion.div>

      {/* Status Tabs */}
      <div className="status-tabs">
        {statuses.map(status => (
          <button
            key={status.id}
            className={`status-tab ${activeStatus === status.id ? 'active' : ''}`}
            onClick={() => setActiveStatus(status.id)}
          >
            <span className="status-dot" style={{ background: status.color }}></span>
            {status.name}
            <span className="status-count">{status.count}</span>
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="orders-toolbar">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by order ID or customer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="toolbar-right">
          <button className="filter-btn">
            <Filter size={18} />
            Filters
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="orders-grid">
        <motion.div className="orders-list-section">
          {filteredOrders.map((order, index) => (
            <motion.div
              key={order.id}
              className={`order-card ${selectedOrder?.id === order.id ? 'selected' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedOrder(order)}
            >
              <div className="order-card-header">
                <div className="order-id-section">
                  <span className="order-id">{order.id}</span>
                  <span className={`order-type ${order.type}`}>{order.type}</span>
                </div>
                <span className={`order-status ${order.status}`}>
                  {getStatusIcon(order.status)}
                  {order.status}
                </span>
              </div>

              <div className="order-customer">
                <h4>{order.customer.name}</h4>
                <span>{order.items.length} items • ${order.total.toFixed(2)}</span>
              </div>

              <div className="order-card-footer">
                <span className="order-time">
                  <Clock size={14} />
                  {order.time} • {order.date}
                </span>
                <button className="view-btn">
                  <Eye size={16} />
                  View
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Order Details Panel */}
        {selectedOrder && (
          <motion.div
            className="order-details-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="panel-header">
              <div>
                <h2>{selectedOrder.id}</h2>
                <span className={`order-status ${selectedOrder.status}`}>
                  {getStatusIcon(selectedOrder.status)}
                  {selectedOrder.status}
                </span>
              </div>
              <button className="more-btn">
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="customer-section">
              <h3>Customer Details</h3>
              <div className="customer-info">
                <div className="info-row">
                  <span className="info-label">Name</span>
                  <span className="info-value">{selectedOrder.customer.name}</span>
                </div>
                <div className="info-row">
                  <Phone size={16} />
                  <span className="info-value">{selectedOrder.customer.phone}</span>
                </div>
                <div className="info-row">
                  <MapPin size={16} />
                  <span className="info-value">{selectedOrder.customer.address}</span>
                </div>
              </div>
            </div>

            <div className="items-section">
              <h3>Order Items</h3>
              <div className="items-list">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="order-item-row">
                    <div className="item-details">
                      <span className="item-qty">{item.qty}x</span>
                      <span className="item-name">{item.name}</span>
                    </div>
                    <span className="item-price">${(item.qty * item.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="order-total-row">
                <span>Total</span>
                <span className="total-amount">${selectedOrder.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="action-buttons">
              {selectedOrder.status === 'pending' && (
                <>
                  <button className="action-btn confirm">Confirm Order</button>
                  <button className="action-btn cancel">Cancel</button>
                </>
              )}
              {selectedOrder.status === 'confirmed' && (
                <button className="action-btn prepare">Start Preparing</button>
              )}
              {selectedOrder.status === 'preparing' && (
                <button className="action-btn ready">Mark as Ready</button>
              )}
              {selectedOrder.status === 'ready' && (
                <button className="action-btn deliver">Mark as Delivered</button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Orders;
