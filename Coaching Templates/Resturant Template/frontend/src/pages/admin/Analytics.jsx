import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Users,
  Star,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Filter
} from 'lucide-react';
import './Analytics.css';

const Analytics = () => {
  const revenueData = [
    { day: 'Mon', value: 2400 },
    { day: 'Tue', value: 3200 },
    { day: 'Wed', value: 2800 },
    { day: 'Thu', value: 4100 },
    { day: 'Fri', value: 4800 },
    { day: 'Sat', value: 5200 },
    { day: 'Sun', value: 4600 }
  ];

  const maxValue = Math.max(...revenueData.map(d => d.value));

  const topDishes = [
    { name: 'Truffle Risotto', orders: 156, revenue: 4992, trend: 12 },
    { name: 'Wagyu Steak', orders: 89, revenue: 6052, trend: 8 },
    { name: 'Lobster Bisque', orders: 142, revenue: 2556, trend: -3 },
    { name: 'Crème Brûlée', orders: 203, revenue: 2842, trend: 15 },
    { name: 'Salmon Tartare', orders: 98, revenue: 2156, trend: 5 }
  ];

  const categoryStats = [
    { name: 'Appetizers', percentage: 28, color: '#FF6B35' },
    { name: 'Main Courses', percentage: 42, color: '#2A9D8F' },
    { name: 'Desserts', percentage: 18, color: '#8B5CF6' },
    { name: 'Beverages', percentage: 12, color: '#3B82F6' }
  ];

  const peakHours = [
    { hour: '11 AM', orders: 12 },
    { hour: '12 PM', orders: 28 },
    { hour: '1 PM', orders: 35 },
    { hour: '2 PM', orders: 22 },
    { hour: '5 PM', orders: 18 },
    { hour: '6 PM', orders: 32 },
    { hour: '7 PM', orders: 48 },
    { hour: '8 PM', orders: 45 },
    { hour: '9 PM', orders: 28 }
  ];

  const maxOrders = Math.max(...peakHours.map(h => h.orders));

  return (
    <div className="analytics-page">
      {/* Header */}
      <div className="analytics-header">
        <div className="header-left">
          <h1>Analytics Dashboard</h1>
          <p>Insights and performance metrics for your restaurant</p>
        </div>
        <div className="header-actions">
          <button className="date-filter">
            <Calendar size={18} />
            Last 7 Days
          </button>
          <button className="export-btn">
            <Download size={18} />
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <motion.div
        className="key-metrics"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="metric-card">
          <div className="metric-icon green">
            <DollarSign size={24} />
          </div>
          <div className="metric-details">
            <span className="metric-label">Total Revenue</span>
            <h2>$27,100</h2>
            <div className="metric-change positive">
              <ArrowUpRight size={16} />
              <span>+12.5% from last week</span>
            </div>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon orange">
            <ShoppingBag size={24} />
          </div>
          <div className="metric-details">
            <span className="metric-label">Total Orders</span>
            <h2>486</h2>
            <div className="metric-change positive">
              <ArrowUpRight size={16} />
              <span>+8.2% from last week</span>
            </div>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon purple">
            <Users size={24} />
          </div>
          <div className="metric-details">
            <span className="metric-label">New Customers</span>
            <h2>68</h2>
            <div className="metric-change positive">
              <ArrowUpRight size={16} />
              <span>+15.3% from last week</span>
            </div>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon blue">
            <Star size={24} />
          </div>
          <div className="metric-details">
            <span className="metric-label">Avg. Rating</span>
            <h2>4.8</h2>
            <div className="metric-change negative">
              <ArrowDownRight size={16} />
              <span>-0.1 from last week</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* Revenue Chart */}
        <motion.div
          className="chart-card revenue-chart"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="chart-header">
            <div>
              <h3>Weekly Revenue</h3>
              <p>Revenue trends for the past week</p>
            </div>
            <button className="filter-btn">
              <Filter size={16} />
              Filter
            </button>
          </div>
          <div className="bar-chart">
            {revenueData.map((data, index) => (
              <div key={index} className="bar-column">
                <div className="bar-wrapper">
                  <motion.div
                    className="bar"
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.value / maxValue) * 100}%` }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <span className="bar-value">${(data.value / 1000).toFixed(1)}k</span>
                  </motion.div>
                </div>
                <span className="bar-label">{data.day}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          className="chart-card category-chart"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="chart-header">
            <h3>Sales by Category</h3>
          </div>
          <div className="donut-chart">
            <svg viewBox="0 0 36 36" className="donut">
              {categoryStats.reduce((acc, stat, index) => {
                const offset = acc.offset;
                const path = (
                  <circle
                    key={index}
                    className="donut-segment"
                    cx="18"
                    cy="18"
                    r="15.915"
                    fill="transparent"
                    stroke={stat.color}
                    strokeWidth="3.5"
                    strokeDasharray={`${stat.percentage} ${100 - stat.percentage}`}
                    strokeDashoffset={-offset}
                  />
                );
                acc.paths.push(path);
                acc.offset += stat.percentage;
                return acc;
              }, { paths: [], offset: 25 }).paths}
            </svg>
            <div className="donut-center">
              <span className="donut-total">$27.1k</span>
              <span className="donut-label">Total</span>
            </div>
          </div>
          <div className="category-legend">
            {categoryStats.map((cat, index) => (
              <div key={index} className="legend-item">
                <span className="legend-color" style={{ background: cat.color }}></span>
                <span className="legend-name">{cat.name}</span>
                <span className="legend-value">{cat.percentage}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Dishes */}
        <motion.div
          className="chart-card dishes-chart"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="chart-header">
            <h3>Top Selling Dishes</h3>
            <a href="#" className="view-all">View All</a>
          </div>
          <div className="dishes-list">
            {topDishes.map((dish, index) => (
              <div key={index} className="dish-row">
                <div className="dish-rank">{index + 1}</div>
                <div className="dish-info">
                  <h4>{dish.name}</h4>
                  <span>{dish.orders} orders</span>
                </div>
                <div className="dish-revenue">
                  <span className="revenue-value">${dish.revenue}</span>
                  <span className={`trend ${dish.trend > 0 ? 'positive' : 'negative'}`}>
                    {dish.trend > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {Math.abs(dish.trend)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Peak Hours */}
        <motion.div
          className="chart-card peak-hours-chart"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="chart-header">
            <h3>Peak Hours</h3>
            <span className="chart-subtitle">Orders per hour today</span>
          </div>
          <div className="hours-chart">
            {peakHours.map((hour, index) => (
              <div key={index} className="hour-bar">
                <motion.div
                  className="hour-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${(hour.orders / maxOrders) * 100}%` }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                >
                  <span className="hour-orders">{hour.orders}</span>
                </motion.div>
                <span className="hour-label">{hour.hour}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Additional Stats */}
      <motion.div
        className="additional-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="additional-stat">
          <div className="stat-header">
            <span className="stat-title">Avg. Order Value</span>
            <span className="stat-badge positive">+5.2%</span>
          </div>
          <h3>$55.76</h3>
          <div className="stat-comparison">
            <span>vs $52.98 last week</span>
          </div>
        </div>
        <div className="additional-stat">
          <div className="stat-header">
            <span className="stat-title">Table Turnover</span>
            <span className="stat-badge positive">+8.4%</span>
          </div>
          <h3>3.2x</h3>
          <div className="stat-comparison">
            <span>vs 2.9x last week</span>
          </div>
        </div>
        <div className="additional-stat">
          <div className="stat-header">
            <span className="stat-title">Avg. Prep Time</span>
            <span className="stat-badge negative">+2.1%</span>
          </div>
          <h3>18 min</h3>
          <div className="stat-comparison">
            <span>vs 17.6 min last week</span>
          </div>
        </div>
        <div className="additional-stat">
          <div className="stat-header">
            <span className="stat-title">Customer Return Rate</span>
            <span className="stat-badge positive">+3.8%</span>
          </div>
          <h3>42%</h3>
          <div className="stat-comparison">
            <span>vs 40.5% last week</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;
