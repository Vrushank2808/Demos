import {
  DollarSign,
  ShoppingBag,
  Users,
  TrendingUp,
  ArrowUp,
  ArrowDown,
  Clock,
  Star,
  MoreVertical
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$45,678',
      change: '+12.5%',
      positive: true,
      icon: DollarSign,
      color: '#FF6B35'
    },
    {
      title: 'Total Orders',
      value: '1,234',
      change: '+8.2%',
      positive: true,
      icon: ShoppingBag,
      color: '#2A9D8F'
    },
    {
      title: 'Active Customers',
      value: '890',
      change: '+15.3%',
      positive: true,
      icon: Users,
      color: '#9B5DE5'
    },
    {
      title: 'Avg Order Value',
      value: '$37.05',
      change: '-2.4%',
      positive: false,
      icon: TrendingUp,
      color: '#F4A261'
    },
  ];

  const recentOrders = [
    { id: '#1234', customer: 'John Doe', items: 3, total: '$45.99', status: 'Completed', time: '10 min ago' },
    { id: '#1235', customer: 'Jane Smith', items: 5, total: '$78.50', status: 'In Progress', time: '25 min ago' },
    { id: '#1236', customer: 'Mike Johnson', items: 2, total: '$32.00', status: 'Pending', time: '1 hr ago' },
    { id: '#1237', customer: 'Sarah Williams', items: 4, total: '$56.75', status: 'Completed', time: '2 hrs ago' },
    { id: '#1238', customer: 'Tom Brown', items: 1, total: '$18.99', status: 'In Progress', time: '3 hrs ago' },
  ];

  const popularItems = [
    { name: 'Grilled Ribeye Steak', orders: 156, revenue: '$7,020', rating: 4.9 },
    { name: 'Margherita Pizza', orders: 142, revenue: '$2,693', rating: 4.8 },
    { name: 'Chocolate Lava Cake', orders: 128, revenue: '$1,664', rating: 5.0 },
    { name: 'Atlantic Salmon', orders: 98, revenue: '$3,233', rating: 4.9 },
  ];

  const upcomingReservations = [
    { name: 'David Lee', guests: 4, time: '7:00 PM', table: 'T-5' },
    { name: 'Emma Wilson', guests: 2, time: '7:30 PM', table: 'T-3' },
    { name: 'Chris Martin', guests: 6, time: '8:00 PM', table: 'T-8' },
    { name: 'Lisa Anderson', guests: 3, time: '8:30 PM', table: 'T-2' },
  ];

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>
        <div className="header-actions">
          <select className="period-select">
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="stat-header">
              <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                <stat.icon size={24} />
              </div>
              <button className="stat-more">
                <MoreVertical size={18} />
              </button>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-footer">
              <span className="stat-title">{stat.title}</span>
              <span className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
                {stat.positive ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Recent Orders */}
        <motion.div
          className="dashboard-card orders-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="card-header">
            <h2>Recent Orders</h2>
            <a href="/admin/orders" className="view-all">View All</a>
          </div>
          <div className="orders-table">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.items}</td>
                    <td className="order-total">{order.total}</td>
                    <td>
                      <span className={`status-badge ${order.status.toLowerCase().replace(' ', '-')}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Popular Items */}
        <motion.div
          className="dashboard-card popular-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="card-header">
            <h2>Popular Items</h2>
            <a href="/admin/menu" className="view-all">View Menu</a>
          </div>
          <div className="popular-list">
            {popularItems.map((item, index) => (
              <div key={item.name} className="popular-item">
                <span className="item-rank">{index + 1}</span>
                <div className="item-info">
                  <h4>{item.name}</h4>
                  <div className="item-meta">
                    <span>{item.orders} orders</span>
                    <span className="item-rating">
                      <Star size={14} fill="currentColor" />
                      {item.rating}
                    </span>
                  </div>
                </div>
                <span className="item-revenue">{item.revenue}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Reservations */}
        <motion.div
          className="dashboard-card reservations-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="card-header">
            <h2>Today's Reservations</h2>
            <span className="reservation-count">8 bookings</span>
          </div>
          <div className="reservations-list">
            {upcomingReservations.map((res) => (
              <div key={res.name} className="reservation-item">
                <div className="res-time">
                  <Clock size={16} />
                  <span>{res.time}</span>
                </div>
                <div className="res-info">
                  <h4>{res.name}</h4>
                  <span>{res.guests} guests • Table {res.table}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
