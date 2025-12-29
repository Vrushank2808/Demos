import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
    Stethoscope, LayoutDashboard, Calendar, CalendarPlus, FileText, User,
    LogOut, Menu, X, Bell, ChevronDown, Settings
} from 'lucide-react';
import { useAuth } from '../App';
import './Layout.css';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { path: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
        { path: '/appointments', icon: Calendar, label: 'My Appointments' },
        { path: '/book-appointment', icon: CalendarPlus, label: 'Book Appointment' },
        { path: '/medical-records', icon: FileText, label: 'Medical Records' },
        { path: '/profile', icon: User, label: 'Profile' },
    ];

    return (
        <div className="layout">
            {/* Sidebar */}
            <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <a href="/" className="logo">
                        <div className="logo-icon">
                            <Stethoscope size={24} />
                        </div>
                        <span>MediCare</span>
                    </a>
                    <button
                        className="sidebar-close"
                        onClick={() => setIsSidebarOpen(false)}
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    <div className="nav-label">Menu</div>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.end}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button className="logout-btn" onClick={handleLogout}>
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="main-wrapper">
                {/* Header */}
                <header className="main-header">
                    <div className="header-left">
                        <button
                            className="menu-toggle"
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                        <span className="header-title">Patient Portal</span>
                    </div>

                    <div className="header-right">
                        <button className="header-btn notifications">
                            <Bell size={20} />
                            <span className="notification-badge">2</span>
                        </button>

                        <div className="profile-dropdown">
                            <button
                                className="profile-btn"
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                            >
                                <div className="profile-avatar">
                                    {user?.name?.charAt(0) || 'P'}
                                </div>
                                <div className="profile-info">
                                    <span className="profile-name">{user?.name || 'Patient'}</span>
                                    <span className="profile-email">{user?.email || 'patient@email.com'}</span>
                                </div>
                                <ChevronDown size={16} />
                            </button>

                            {isProfileOpen && (
                                <div className="dropdown-menu">
                                    <NavLink to="/profile" onClick={() => setIsProfileOpen(false)}>
                                        <User size={16} />
                                        My Profile
                                    </NavLink>
                                    <button onClick={handleLogout}>
                                        <LogOut size={16} />
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="main-content">
                    <Outlet />
                </main>
            </div>

            {/* Overlay */}
            {isSidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
        </div>
    );
};

export default Layout;
