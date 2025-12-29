import { useState } from 'react';
import {
  User,
  Building,
  Bell,
  Shield,
  CreditCard,
  Palette,
  Globe,
  Mail,
  Phone,
  MapPin,
  Camera,
  Save,
  Eye,
  EyeOff,
  Check
} from 'lucide-react';
import './Settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [notifications, setNotifications] = useState({
    orderAlerts: true,
    reservations: true,
    reviews: true,
    marketing: false,
    weekly: true
  });

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'restaurant', name: 'Restaurant', icon: Building },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'appearance', name: 'Appearance', icon: Palette }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <motion.div
            className="settings-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>Profile Settings</h2>
            <p className="content-desc">Manage your personal information</p>

            <div className="profile-avatar-section">
              <div className="avatar-preview">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" alt="Profile" />
                <button className="change-avatar">
                  <Camera size={18} />
                </button>
              </div>
              <div className="avatar-info">
                <h3>Profile Photo</h3>
                <p>JPG, GIF or PNG. Max size 2MB</p>
                <button className="upload-btn">Upload New Photo</button>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>First Name</label>
                <input type="text" defaultValue="John" />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" defaultValue="Anderson" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <div className="input-with-icon">
                  <Mail size={18} />
                  <input type="email" defaultValue="john@savoria.com" />
                </div>
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-with-icon">
                  <Phone size={18} />
                  <input type="tel" defaultValue="+1 234 567 8900" />
                </div>
              </div>
              <div className="form-group full-width">
                <label>Bio</label>
                <textarea rows="3" defaultValue="Restaurant manager with 10+ years of experience in fine dining establishments."></textarea>
              </div>
            </div>

            <div className="form-actions">
              <button className="cancel-btn">Cancel</button>
              <button className="save-btn">
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </motion.div>
        );

      case 'restaurant':
        return (
          <motion.div
            className="settings-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>Restaurant Information</h2>
            <p className="content-desc">Update your restaurant details</p>

            <div className="form-grid">
              <div className="form-group full-width">
                <label>Restaurant Name</label>
                <input type="text" defaultValue="Savoria Restaurant" />
              </div>
              <div className="form-group full-width">
                <label>Description</label>
                <textarea rows="4" defaultValue="Experience culinary excellence at Savoria, where traditional recipes meet modern innovation in a stunning waterfront setting."></textarea>
              </div>
              <div className="form-group">
                <label>Cuisine Type</label>
                <select defaultValue="mediterranean">
                  <option value="mediterranean">Mediterranean</option>
                  <option value="italian">Italian</option>
                  <option value="french">French</option>
                  <option value="asian">Asian Fusion</option>
                </select>
              </div>
              <div className="form-group">
                <label>Price Range</label>
                <select defaultValue="high">
                  <option value="low">$ - Budget Friendly</option>
                  <option value="medium">$$ - Moderate</option>
                  <option value="high">$$$ - Upscale</option>
                  <option value="premium">$$$$ - Fine Dining</option>
                </select>
              </div>
              <div className="form-group full-width">
                <label>Address</label>
                <div className="input-with-icon">
                  <MapPin size={18} />
                  <input type="text" defaultValue="123 Waterfront Drive, Marina Bay" />
                </div>
              </div>
              <div className="form-group">
                <label>Opening Time</label>
                <input type="time" defaultValue="11:00" />
              </div>
              <div className="form-group">
                <label>Closing Time</label>
                <input type="time" defaultValue="23:00" />
              </div>
            </div>

            <div className="form-actions">
              <button className="cancel-btn">Cancel</button>
              <button className="save-btn">
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </motion.div>
        );

      case 'notifications':
        return (
          <motion.div
            className="settings-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>Notification Preferences</h2>
            <p className="content-desc">Choose how you want to be notified</p>

            <div className="notification-list">
              <div className="notification-item">
                <div className="notif-info">
                  <h4>Order Alerts</h4>
                  <p>Get notified when new orders come in</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={notifications.orderAlerts}
                    onChange={(e) => setNotifications({ ...notifications, orderAlerts: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="notification-item">
                <div className="notif-info">
                  <h4>Reservation Updates</h4>
                  <p>Receive alerts for new and modified reservations</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={notifications.reservations}
                    onChange={(e) => setNotifications({ ...notifications, reservations: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="notification-item">
                <div className="notif-info">
                  <h4>Customer Reviews</h4>
                  <p>Get notified when customers leave reviews</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={notifications.reviews}
                    onChange={(e) => setNotifications({ ...notifications, reviews: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="notification-item">
                <div className="notif-info">
                  <h4>Marketing Emails</h4>
                  <p>Receive promotional content and updates</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={notifications.marketing}
                    onChange={(e) => setNotifications({ ...notifications, marketing: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="notification-item">
                <div className="notif-info">
                  <h4>Weekly Summary</h4>
                  <p>Get a weekly digest of your restaurant performance</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={notifications.weekly}
                    onChange={(e) => setNotifications({ ...notifications, weekly: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </motion.div>
        );

      case 'security':
        return (
          <motion.div
            className="settings-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>Security Settings</h2>
            <p className="content-desc">Manage your account security</p>

            <div className="security-section">
              <h3>Change Password</h3>
              <div className="form-grid">
                <div className="form-group full-width">
                  <label>Current Password</label>
                  <div className="password-input">
                    <input type={showPassword ? "text" : "password"} placeholder="Enter current password" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div className="form-group">
                  <label>New Password</label>
                  <input type="password" placeholder="Enter new password" />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input type="password" placeholder="Confirm new password" />
                </div>
              </div>
              <button className="save-btn" style={{ marginTop: '20px' }}>
                <Shield size={18} />
                Update Password
              </button>
            </div>

            <div className="security-section">
              <h3>Two-Factor Authentication</h3>
              <p>Add an extra layer of security to your account</p>
              <button className="setup-2fa-btn">
                <Shield size={18} />
                Enable 2FA
              </button>
            </div>

            <div className="security-section">
              <h3>Active Sessions</h3>
              <div className="sessions-list">
                <div className="session-item current">
                  <div className="session-info">
                    <Globe size={20} />
                    <div>
                      <h4>Current Session</h4>
                      <p>Chrome on Windows • New York, USA</p>
                    </div>
                  </div>
                  <span className="current-badge">
                    <Check size={14} />
                    Current
                  </span>
                </div>
                <div className="session-item">
                  <div className="session-info">
                    <Globe size={20} />
                    <div>
                      <h4>Mobile App</h4>
                      <p>iPhone 14 Pro • 2 days ago</p>
                    </div>
                  </div>
                  <button className="revoke-btn">Revoke</button>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'billing':
        return (
          <motion.div
            className="settings-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>Billing & Subscription</h2>
            <p className="content-desc">Manage your payment methods and subscription</p>

            <div className="current-plan">
              <div className="plan-badge">PRO</div>
              <div className="plan-info">
                <h3>Professional Plan</h3>
                <p>$49/month • Renews on Jan 15, 2025</p>
              </div>
              <button className="upgrade-btn">Upgrade Plan</button>
            </div>

            <div className="billing-section">
              <h3>Payment Methods</h3>
              <div className="payment-methods">
                <div className="payment-card active">
                  <div className="card-icon">
                    <CreditCard size={24} />
                  </div>
                  <div className="card-details">
                    <h4>•••• •••• •••• 4242</h4>
                    <p>Expires 12/2026</p>
                  </div>
                  <span className="default-badge">Default</span>
                </div>
              </div>
              <button className="add-payment-btn">+ Add Payment Method</button>
            </div>

            <div className="billing-section">
              <h3>Billing History</h3>
              <div className="invoice-list">
                <div className="invoice-item">
                  <div className="invoice-info">
                    <span className="invoice-date">Dec 15, 2024</span>
                    <span className="invoice-desc">Professional Plan</span>
                  </div>
                  <span className="invoice-amount">$49.00</span>
                  <button className="download-invoice">Download</button>
                </div>
                <div className="invoice-item">
                  <div className="invoice-info">
                    <span className="invoice-date">Nov 15, 2024</span>
                    <span className="invoice-desc">Professional Plan</span>
                  </div>
                  <span className="invoice-amount">$49.00</span>
                  <button className="download-invoice">Download</button>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'appearance':
        return (
          <motion.div
            className="settings-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>Appearance Settings</h2>
            <p className="content-desc">Customize the look and feel of your dashboard</p>

            <div className="appearance-section">
              <h3>Theme</h3>
              <div className="theme-options">
                <div className="theme-option active">
                  <div className="theme-preview light"></div>
                  <span>Light</span>
                </div>
                <div className="theme-option">
                  <div className="theme-preview dark"></div>
                  <span>Dark</span>
                </div>
                <div className="theme-option">
                  <div className="theme-preview system"></div>
                  <span>System</span>
                </div>
              </div>
            </div>

            <div className="appearance-section">
              <h3>Accent Color</h3>
              <div className="color-options">
                <button className="color-option active" style={{ background: '#FF6B35' }}></button>
                <button className="color-option" style={{ background: '#E63946' }}></button>
                <button className="color-option" style={{ background: '#2A9D8F' }}></button>
                <button className="color-option" style={{ background: '#3B82F6' }}></button>
                <button className="color-option" style={{ background: '#8B5CF6' }}></button>
                <button className="color-option" style={{ background: '#EC4899' }}></button>
              </div>
            </div>

            <div className="appearance-section">
              <h3>Sidebar</h3>
              <div className="sidebar-options">
                <label className="checkbox-option">
                  <input type="checkbox" defaultChecked />
                  <span>Collapsed by default</span>
                </label>
                <label className="checkbox-option">
                  <input type="checkbox" defaultChecked />
                  <span>Show icons only</span>
                </label>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account and preferences</p>
      </div>

      <div className="settings-layout">
        <div className="settings-sidebar">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={20} />
                {tab.name}
              </button>
            );
          })}
        </div>

        {renderTabContent()}
      </div>
    </div>
  );
};

export default Settings;
