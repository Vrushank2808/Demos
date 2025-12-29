import { useState } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ShoppingCart,
  UtensilsCrossed,
  Users,
  BarChart3,
  Settings,
  ChefHat,
  Bell,
  Search,
  Menu,
  X,
  LogOut,
  ChevronDown,
  Moon,
  Sun
} from 'lucide-react';
import './AdminLayout.css';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const menuItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
    { path: '/admin/orders', icon: ShoppingCart, label: 'Orders', badge: 12 },
    { path: '/admin/menu', icon: UtensilsCrossed, label: 'Menu Management' },
    { path: '/admin/customers', icon: Users, label: 'Customers' },
    { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  const notifications = [
    { id: 1, title: 'New Order #1234', message: 'A new order has been placed', time: '2 min ago', type: 'order' },
    { id: 2, title: 'Low Stock Alert', message: 'Tomatoes running low', time: '15 min ago', type: 'alert' },
    { id: 3, title: 'New Review', message: '5-star review received', time: '1 hour ago', type: 'review' },
  ];

  return (
    <div className={`admin-layout ${darkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : 'collapsed'}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">
            <ChefHat size={32} className="logo-icon" />
            {sidebarOpen && (
              <motion.span
                className="logo-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Savoria
              </motion.span>
            )}
          </Link>
        </div>

        <nav className="sidebar-nav">
          <ul className="sidebar-menu">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.exact}
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <item.icon size={22} className="sidebar-icon" />
                  {sidebarOpen && (
                    <>
                      <span className="sidebar-label">{item.label}</span>
                      {item.badge && (
                        <span className="sidebar-badge">{item.badge}</span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="sidebar-link back-link">
            <LogOut size={22} className="sidebar-icon" />
            {sidebarOpen && <span className="sidebar-label">Back to Site</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        {/* Header */}
        <header className="admin-header">
          <div className="header-left">
            <button
              className="sidebar-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <div className="header-search">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Search orders, menu items, customers..."
                className="search-input"
              />
            </div>
          </div>

          <div className="header-right">
            <button
              className="header-btn theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <Sun size={22} /> : <Moon size={22} />}
            </button>

            {/* Notifications */}
            <div className="notifications-wrapper">
              <button
                className="header-btn notifications-btn"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <Bell size={22} />
                <span className="notification-dot"></span>
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    className="notifications-dropdown"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <div className="dropdown-header">
                      <h4>Notifications</h4>
                      <button className="mark-read">Mark all as read</button>
                    </div>
                    <div className="notifications-list">
                      {notifications.map((notif) => (
                        <div key={notif.id} className={`notification-item ${notif.type}`}>
                          <div className="notification-content">
                            <h5>{notif.title}</h5>
                            <p>{notif.message}</p>
                            <span className="notification-time">{notif.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="dropdown-footer">
                      <Link to="/admin/notifications">View all notifications</Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile */}
            <div className="profile-wrapper">
              <button
                className="profile-btn"
                onClick={() => setProfileOpen(!profileOpen)}
              >
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                  alt="Admin"
                  className="profile-avatar"
                />
                <div className="profile-info">
                  <span className="profile-name">John Doe</span>
                  <span className="profile-role">Admin</span>
                </div>
                <ChevronDown size={18} className={`chevron ${profileOpen ? 'open' : ''}`} />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    className="profile-dropdown"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <Link to="/admin/settings" className="dropdown-item">
                      <Settings size={18} />
                      <span>Settings</span>
                    </Link>
                    <Link to="/" className="dropdown-item logout">
                      <LogOut size={18} />
                      <span>Logout</span>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
