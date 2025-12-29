import { useState, useRef, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth, useTheme } from '../App';
import {
    Activity, LayoutDashboard, Calendar, Users, UserCog, Building2,
    BarChart3, Settings, LogOut, Menu, X, Bell, Search, ChevronDown,
    Check, Clock, AlertCircle
} from 'lucide-react';
import './Layout.css';

const Layout = ({ children }) => {
    const { user, logout } = useAuth();
    const { t } = useTheme();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const notificationRef = useRef(null);
    const location = useLocation();

    const [notifications, setNotifications] = useState([
        { id: 1, type: 'appointment', message: 'New appointment request from John Doe', time: '5 min ago', read: false },
        { id: 2, type: 'patient', message: 'Patient Sarah Johnson checked in', time: '15 min ago', read: false },
        { id: 3, type: 'alert', message: 'Emergency case in Department 3', time: '30 min ago', read: false },
        { id: 4, type: 'appointment', message: 'Appointment #1234 completed', time: '1 hour ago', read: true }
    ]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = (id) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'appointment': return <Calendar size={16} />;
            case 'patient': return <Users size={16} />;
            case 'alert': return <AlertCircle size={16} />;
            default: return <Bell size={16} />;
        }
    };

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const navItems = [
        { path: '/', icon: <LayoutDashboard size={20} aria-hidden="true" />, label: t('dashboard') },
        { path: '/appointments', icon: <Calendar size={20} aria-hidden="true" />, label: t('appointments') },
        { path: '/patients', icon: <Users size={20} aria-hidden="true" />, label: t('patients') },
        { path: '/doctors', icon: <UserCog size={20} aria-hidden="true" />, label: t('doctors') },
        { path: '/departments', icon: <Building2 size={20} aria-hidden="true" />, label: t('departments') },
        { path: '/analytics', icon: <BarChart3 size={20} aria-hidden="true" />, label: t('analytics') },
        { path: '/settings', icon: <Settings size={20} aria-hidden="true" />, label: t('settings') }
    ];

    const getPageTitle = () => {
        const current = navItems.find(item => item.path === location.pathname);
        return current ? current.label : t('dashboard');
    };

    return (
        <div className={`admin-layout ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
            {/* Sidebar */}
            <aside className="sidebar" aria-label="Main navigation">
                <div className="sidebar-header">
                    <div className="logo" aria-label="Medicare Admin">
                        <Activity size={24} aria-hidden="true" />
                        <span>Medicare</span>
                    </div>
                    <button
                        className="sidebar-toggle"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
                        aria-expanded={sidebarOpen}
                    >
                        {sidebarOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
                    </button>
                </div>

                <nav className="sidebar-nav" role="navigation" aria-label="Admin navigation">
                    <div className="nav-section">
                        <span className="nav-section-title">{t('mainMenu')}</span>
                        {navItems.slice(0, 5).map(item => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </NavLink>
                        ))}
                    </div>

                    <div className="nav-section">
                        <span className="nav-section-title">{t('settingsLabel')}</span>
                        {navItems.slice(5).map(item => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </NavLink>
                        ))}
                    </div>
                </nav>

                <div className="sidebar-footer">
                    <div className="user-info">
                        <div className="user-avatar">
                            {user?.firstName?.charAt(0) || 'A'}
                        </div>
                        <div className="user-details">
                            <span className="user-name">{user?.firstName || 'Admin'} {user?.lastName || ''}</span>
                            <span className="user-role">{user?.role || 'Administrator'}</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="main-wrapper">
                {/* Header */}
                <header className="main-header" role="banner">
                    <div className="header-left">
                        <button
                            className="mobile-menu-btn"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            aria-label="Toggle navigation menu"
                        >
                            <Menu size={24} aria-hidden="true" />
                        </button>
                        <h1 className="page-title">{getPageTitle()}</h1>
                    </div>

                    <div className="header-right">
                        <div className="header-search">
                            <Search size={18} aria-hidden="true" />
                            <input type="text" placeholder={t('search')} aria-label="Search" />
                        </div>

                        <div className="header-notification-wrapper" ref={notificationRef}>
                            <button
                                className="header-notification"
                                onClick={() => setShowNotifications(!showNotifications)}
                                aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
                                aria-expanded={showNotifications}
                                aria-haspopup="true"
                            >
                                <Bell size={20} aria-hidden="true" />
                                {unreadCount > 0 && <span className="notification-badge" aria-hidden="true">{unreadCount}</span>}
                            </button>

                            {showNotifications && (
                                <div className="notification-dropdown">
                                    <div className="notification-header">
                                        <h4>{t('notifications') || 'Notifications'}</h4>
                                        {unreadCount > 0 && (
                                            <button className="mark-all-read" onClick={markAllAsRead}>
                                                <Check size={14} />
                                                Mark all read
                                            </button>
                                        )}
                                    </div>
                                    <div className="notification-list">
                                        {notifications.length === 0 ? (
                                            <div className="notification-empty">
                                                <Bell size={24} />
                                                <p>No notifications</p>
                                            </div>
                                        ) : (
                                            notifications.map(notification => (
                                                <div
                                                    key={notification.id}
                                                    className={`notification-item ${!notification.read ? 'unread' : ''}`}
                                                    onClick={() => markAsRead(notification.id)}
                                                >
                                                    <div className={`notification-icon ${notification.type}`}>
                                                        {getNotificationIcon(notification.type)}
                                                    </div>
                                                    <div className="notification-content">
                                                        <p>{notification.message}</p>
                                                        <span className="notification-time">
                                                            <Clock size={12} />
                                                            {notification.time}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="header-profile">
                            <button
                                className="profile-btn"
                                onClick={() => setShowProfileMenu(!showProfileMenu)}
                                aria-expanded={showProfileMenu}
                                aria-haspopup="true"
                            >
                                <div className="profile-avatar">
                                    {user?.firstName?.charAt(0) || 'A'}
                                </div>
                                <ChevronDown size={16} aria-hidden="true" />
                            </button>

                            {showProfileMenu && (
                                <div className="profile-dropdown">
                                    <div className="profile-info">
                                        <span className="profile-name">{user?.firstName || 'Admin'} {user?.lastName || ''}</span>
                                        <span className="profile-email">{user?.email || 'admin@medicare.com'}</span>
                                    </div>
                                    <hr />
                                    <NavLink to="/settings" className="dropdown-item" onClick={() => setShowProfileMenu(false)}>
                                        <Settings size={16} />
                                        <span>{t('settings')}</span>
                                    </NavLink>
                                    <button className="dropdown-item logout" onClick={logout}>
                                        <LogOut size={16} />
                                        <span>{t('logout')}</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="main-content">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
