import { useState, useContext } from 'react';
import { User, Bell, Lock, Globe, Palette, Database, Mail, Save, Eye, EyeOff } from 'lucide-react';
import { ThemeContext } from '../App';
import './Settings.css';

const Settings = () => {
    const { darkMode, setDarkMode, language, setLanguage } = useContext(ThemeContext);
    const [activeTab, setActiveTab] = useState('profile');
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: 'Admin User',
        email: 'admin@hospital.com',
        phone: '+1 234 567 890',
        role: 'Super Admin',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
        emailNotifications: true,
        smsNotifications: false,
        appointmentReminders: true,
        weeklyReports: true,
        hospitalName: 'City General Hospital',
        address: '123 Medical Center Drive, New York, NY 10001',
        contactEmail: 'contact@hospital.com',
        contactPhone: '+1 800 123 4567',
        workingHours: '24/7',
        timezone: 'America/New_York'
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'security', label: 'Security', icon: Lock },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'appearance', label: 'Appearance', icon: Palette },
        { id: 'hospital', label: 'Hospital Info', icon: Database },
        { id: 'email', label: 'Email Settings', icon: Mail }
    ];

    return (
        <div className="settings-page">
            <header className="page-header">
                <div>
                    <h1>Settings</h1>
                    <p>Manage your account and system preferences</p>
                </div>
            </header>

            <div className="settings-container">
                {/* Sidebar */}
                <div className="settings-sidebar">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <tab.icon size={18} />
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="settings-content">
                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <div className="settings-section">
                            <div className="section-header">
                                <h2>Profile Information</h2>
                                <p>Update your personal details and profile picture</p>
                            </div>
                            <div className="profile-card">
                                <div className="profile-avatar">
                                    <div className="avatar-circle">AU</div>
                                    <button className="btn btn-outline btn-sm">Change Photo</button>
                                </div>
                                <div className="profile-form">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Full Name</label>
                                            <input
                                                type="text"
                                                className="form-input"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Email Address</label>
                                            <input
                                                type="email"
                                                className="form-input"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Phone Number</label>
                                            <input
                                                type="tel"
                                                className="form-input"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Role</label>
                                            <input
                                                type="text"
                                                className="form-input"
                                                name="role"
                                                value={formData.role}
                                                disabled
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="section-footer">
                                <button className="btn btn-primary">
                                    <Save size={18} />
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Security Tab */}
                    {activeTab === 'security' && (
                        <div className="settings-section">
                            <div className="section-header">
                                <h2>Security Settings</h2>
                                <p>Manage your password and security preferences</p>
                            </div>
                            <div className="settings-card">
                                <h3>Change Password</h3>
                                <div className="form-group">
                                    <label className="form-label">Current Password</label>
                                    <div className="password-input">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            className="form-input"
                                            name="currentPassword"
                                            value={formData.currentPassword}
                                            onChange={handleInputChange}
                                            placeholder="Enter current password"
                                        />
                                        <button
                                            className="password-toggle"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">New Password</label>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            className="form-input"
                                            name="newPassword"
                                            value={formData.newPassword}
                                            onChange={handleInputChange}
                                            placeholder="Enter new password"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Confirm Password</label>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            className="form-input"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleInputChange}
                                            placeholder="Confirm new password"
                                        />
                                    </div>
                                </div>
                                <div className="password-requirements">
                                    <p>Password must contain:</p>
                                    <ul>
                                        <li>At least 8 characters</li>
                                        <li>One uppercase letter</li>
                                        <li>One lowercase letter</li>
                                        <li>One number</li>
                                        <li>One special character</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="section-footer">
                                <button className="btn btn-primary">
                                    <Lock size={18} />
                                    Update Password
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Notifications Tab */}
                    {activeTab === 'notifications' && (
                        <div className="settings-section">
                            <div className="section-header">
                                <h2>Notification Preferences</h2>
                                <p>Choose how you want to receive notifications</p>
                            </div>
                            <div className="settings-card">
                                <div className="toggle-option">
                                    <div className="toggle-info">
                                        <span className="toggle-label">Email Notifications</span>
                                        <span className="toggle-description">Receive notifications via email</span>
                                    </div>
                                    <label className="toggle-switch">
                                        <input
                                            type="checkbox"
                                            name="emailNotifications"
                                            checked={formData.emailNotifications}
                                            onChange={handleInputChange}
                                        />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                                <div className="toggle-option">
                                    <div className="toggle-info">
                                        <span className="toggle-label">SMS Notifications</span>
                                        <span className="toggle-description">Receive notifications via text message</span>
                                    </div>
                                    <label className="toggle-switch">
                                        <input
                                            type="checkbox"
                                            name="smsNotifications"
                                            checked={formData.smsNotifications}
                                            onChange={handleInputChange}
                                        />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                                <div className="toggle-option">
                                    <div className="toggle-info">
                                        <span className="toggle-label">Appointment Reminders</span>
                                        <span className="toggle-description">Get reminders for upcoming appointments</span>
                                    </div>
                                    <label className="toggle-switch">
                                        <input
                                            type="checkbox"
                                            name="appointmentReminders"
                                            checked={formData.appointmentReminders}
                                            onChange={handleInputChange}
                                        />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                                <div className="toggle-option">
                                    <div className="toggle-info">
                                        <span className="toggle-label">Weekly Reports</span>
                                        <span className="toggle-description">Receive weekly summary reports</span>
                                    </div>
                                    <label className="toggle-switch">
                                        <input
                                            type="checkbox"
                                            name="weeklyReports"
                                            checked={formData.weeklyReports}
                                            onChange={handleInputChange}
                                        />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                            </div>
                            <div className="section-footer">
                                <button className="btn btn-primary">
                                    <Save size={18} />
                                    Save Preferences
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Appearance Tab */}
                    {activeTab === 'appearance' && (
                        <div className="settings-section">
                            <div className="section-header">
                                <h2>Appearance Settings</h2>
                                <p>Customize the look and feel of the dashboard</p>
                            </div>
                            <div className="settings-card">
                                <h3>Theme</h3>
                                <div className="theme-options">
                                    <button
                                        className={`theme-option ${!darkMode ? 'active' : ''}`}
                                        onClick={() => setDarkMode(false)}
                                    >
                                        <div className="theme-preview light"></div>
                                        <span>Light</span>
                                    </button>
                                    <button
                                        className={`theme-option ${darkMode ? 'active' : ''}`}
                                        onClick={() => setDarkMode(true)}
                                    >
                                        <div className="theme-preview dark"></div>
                                        <span>Dark</span>
                                    </button>
                                </div>
                            </div>
                            <div className="settings-card">
                                <h3>Language</h3>
                                <div className="form-group">
                                    <select
                                        className="form-select"
                                        value={language}
                                        onChange={(e) => setLanguage(e.target.value)}
                                    >
                                        <option value="en">English</option>
                                        <option value="es">Español</option>
                                        <option value="fr">Français</option>
                                        <option value="de">Deutsch</option>
                                        <option value="zh">中文</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Hospital Info Tab */}
                    {activeTab === 'hospital' && (
                        <div className="settings-section">
                            <div className="section-header">
                                <h2>Hospital Information</h2>
                                <p>Update hospital details and contact information</p>
                            </div>
                            <div className="settings-card">
                                <div className="form-group">
                                    <label className="form-label">Hospital Name</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        name="hospitalName"
                                        value={formData.hospitalName}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Address</label>
                                    <textarea
                                        className="form-textarea"
                                        rows="2"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                    ></textarea>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Contact Email</label>
                                        <input
                                            type="email"
                                            className="form-input"
                                            name="contactEmail"
                                            value={formData.contactEmail}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Contact Phone</label>
                                        <input
                                            type="tel"
                                            className="form-input"
                                            name="contactPhone"
                                            value={formData.contactPhone}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Working Hours</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            name="workingHours"
                                            value={formData.workingHours}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Timezone</label>
                                        <select
                                            className="form-select"
                                            name="timezone"
                                            value={formData.timezone}
                                            onChange={handleInputChange}
                                        >
                                            <option value="America/New_York">Eastern Time (ET)</option>
                                            <option value="America/Chicago">Central Time (CT)</option>
                                            <option value="America/Denver">Mountain Time (MT)</option>
                                            <option value="America/Los_Angeles">Pacific Time (PT)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="section-footer">
                                <button className="btn btn-primary">
                                    <Save size={18} />
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Email Settings Tab */}
                    {activeTab === 'email' && (
                        <div className="settings-section">
                            <div className="section-header">
                                <h2>Email Configuration</h2>
                                <p>Configure email server settings for notifications</p>
                            </div>
                            <div className="settings-card">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">SMTP Host</label>
                                        <input type="text" className="form-input" placeholder="smtp.example.com" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">SMTP Port</label>
                                        <input type="number" className="form-input" placeholder="587" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">SMTP Username</label>
                                        <input type="text" className="form-input" placeholder="username" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">SMTP Password</label>
                                        <input type="password" className="form-input" placeholder="••••••••" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">From Email Address</label>
                                    <input type="email" className="form-input" placeholder="noreply@hospital.com" />
                                </div>
                                <div className="toggle-option">
                                    <div className="toggle-info">
                                        <span className="toggle-label">Use TLS/SSL</span>
                                        <span className="toggle-description">Enable secure connection</span>
                                    </div>
                                    <label className="toggle-switch">
                                        <input type="checkbox" defaultChecked />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                            </div>
                            <div className="section-footer">
                                <button className="btn btn-outline">Test Connection</button>
                                <button className="btn btn-primary">
                                    <Save size={18} />
                                    Save Configuration
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
