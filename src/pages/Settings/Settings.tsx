import { useState } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import "./settings.css";

type SettingsTab =
  | "profile"
  | "preferences"
  | "notifications"
  | "security"
  | "appearance";

const Settings = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);

  const navigationItems = [
    {
      id: "profile" as SettingsTab,
      label: "Profile",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
    {
      id: "preferences" as SettingsTab,
      label: "Preferences",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v6m0 6v6m9-9h-6m-6 0H3" />
        </svg>
      ),
    },
    {
      id: "notifications" as SettingsTab,
      label: "Notifications",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      ),
    },
    {
      id: "security" as SettingsTab,
      label: "Security",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
    {
      id: "appearance" as SettingsTab,
      label: "Appearance",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1-8.313-12.454z" />
        </svg>
      ),
    },
  ];

  const renderProfileSection = () => (
    <>
      <div className="settings-section">
        <div className="settings-section-header">
          <h2 className="settings-section-title">Personal Information</h2>
          <p className="settings-section-description">
            Update your personal details and contact information
          </p>
        </div>
        <div className="settings-section-content">
          <div className="profile-avatar-section">
            <div className="profile-avatar">T</div>
            <div className="profile-avatar-info">
              <h3>Profile Photo</h3>
              <p>Upload a new avatar or change your existing one</p>
              <div className="settings-button-group">
                <button className="settings-button settings-button-primary">
                  Upload New
                </button>
                <button className="settings-button settings-button-secondary">
                  Remove
                </button>
              </div>
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Full Name</label>
              <input
                type="text"
                className="settings-input"
                placeholder="TizCode"
                defaultValue="TizCode"
              />
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Email Address</label>
              <input
                type="email"
                className="settings-input"
                placeholder="tizcode@example.com"
                defaultValue="tizcode@example.com"
              />
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Phone Number</label>
              <input
                type="tel"
                className="settings-input"
                placeholder="+1 (555) 000-0000"
                defaultValue="+1 (555) 123-4567"
              />
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Bio</label>
              <textarea
                className="settings-textarea"
                placeholder="Tell us about yourself..."
                defaultValue="Web developer passionate about creating amazing user experiences."
              />
            </div>
          </div>

          <div className="settings-button-group">
            <button className="settings-button settings-button-primary">
              Save Changes
            </button>
            <button className="settings-button settings-button-secondary">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  );

  const renderPreferencesSection = () => (
    <>
      <div className="settings-section">
        <div className="settings-section-header">
          <h2 className="settings-section-title">General Preferences</h2>
          <p className="settings-section-description">
            Customize your experience and workflow
          </p>
        </div>
        <div className="settings-section-content">
          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Language</label>
              <p className="settings-item-description">
                Select your preferred language
              </p>
            </div>
            <div className="settings-item-control">
              <select className="settings-select" defaultValue="en">
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="ja">Japanese</option>
              </select>
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Timezone</label>
              <p className="settings-item-description">
                Set your local timezone for accurate timestamps
              </p>
            </div>
            <div className="settings-item-control">
              <select className="settings-select" defaultValue="utc-5">
                <option value="utc-8">Pacific Time (UTC-8)</option>
                <option value="utc-5">Eastern Time (UTC-5)</option>
                <option value="utc+0">UTC</option>
                <option value="utc+1">Central European Time (UTC+1)</option>
                <option value="utc+9">Japan Time (UTC+9)</option>
              </select>
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Date Format</label>
              <p className="settings-item-description">
                Choose how dates are displayed
              </p>
            </div>
            <div className="settings-item-control">
              <select className="settings-select" defaultValue="mm-dd-yyyy">
                <option value="mm-dd-yyyy">MM/DD/YYYY</option>
                <option value="dd-mm-yyyy">DD/MM/YYYY</option>
                <option value="yyyy-mm-dd">YYYY-MM-DD</option>
              </select>
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Time Format</label>
              <p className="settings-item-description">
                Choose between 12-hour or 24-hour format
              </p>
            </div>
            <div className="settings-item-control">
              <select className="settings-select" defaultValue="12">
                <option value="12">12-hour (2:30 PM)</option>
                <option value="24">24-hour (14:30)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderNotificationsSection = () => (
    <>
      <div className="settings-section">
        <div className="settings-section-header">
          <h2 className="settings-section-title">Notification Preferences</h2>
          <p className="settings-section-description">
            Manage how you receive notifications
          </p>
        </div>
        <div className="settings-section-content">
          <div className="notification-items">
            <div className="notification-item">
              <div className="notification-item-info">
                <h4 className="notification-item-title">Email Notifications</h4>
                <p className="notification-item-description">
                  Receive notifications via email
                </p>
              </div>
              <div
                className={`toggle-switch ${
                  emailNotifications ? "active" : ""
                }`}
                onClick={() => setEmailNotifications(!emailNotifications)}
              >
                <div className="toggle-switch-handle"></div>
              </div>
            </div>

            <div className="notification-item">
              <div className="notification-item-info">
                <h4 className="notification-item-title">Push Notifications</h4>
                <p className="notification-item-description">
                  Get push notifications on your devices
                </p>
              </div>
              <div
                className={`toggle-switch ${pushNotifications ? "active" : ""}`}
                onClick={() => setPushNotifications(!pushNotifications)}
              >
                <div className="toggle-switch-handle"></div>
              </div>
            </div>

            <div className="notification-item">
              <div className="notification-item-info">
                <h4 className="notification-item-title">Marketing Emails</h4>
                <p className="notification-item-description">
                  Receive updates about new features and promotions
                </p>
              </div>
              <div
                className={`toggle-switch ${marketingEmails ? "active" : ""}`}
                onClick={() => setMarketingEmails(!marketingEmails)}
              >
                <div className="toggle-switch-handle"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderSecuritySection = () => (
    <>
      <div className="settings-section">
        <div className="settings-section-header">
          <h2 className="settings-section-title">Security Settings</h2>
          <p className="settings-section-description">
            Manage your password and security preferences
          </p>
        </div>
        <div className="settings-section-content">
          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Current Password</label>
              <input
                type="password"
                className="settings-input"
                placeholder="Enter current password"
              />
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">New Password</label>
              <input
                type="password"
                className="settings-input"
                placeholder="Enter new password"
              />
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">
                Confirm New Password
              </label>
              <input
                type="password"
                className="settings-input"
                placeholder="Confirm new password"
              />
            </div>
          </div>

          <div className="settings-button-group">
            <button className="settings-button settings-button-primary">
              Update Password
            </button>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h2 className="settings-section-title">Two-Factor Authentication</h2>
          <p className="settings-section-description">
            Add an extra layer of security to your account
          </p>
        </div>
        <div className="settings-section-content">
          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Enable 2FA</label>
              <p className="settings-item-description">
                Secure your account with two-factor authentication
              </p>
            </div>
            <div className="settings-item-control">
              <div
                className={`toggle-switch ${twoFactorAuth ? "active" : ""}`}
                onClick={() => setTwoFactorAuth(!twoFactorAuth)}
              >
                <div className="toggle-switch-handle"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="danger-zone">
        <div className="danger-zone-header">
          <h3 className="danger-zone-title">Danger Zone</h3>
          <p className="danger-zone-description">
            Irreversible and destructive actions
          </p>
        </div>
        <div className="settings-button-group">
          <button className="settings-button settings-button-danger">
            Delete Account
          </button>
        </div>
      </div>
    </>
  );

  const renderAppearanceSection = () => (
    <>
      <div className="settings-section">
        <div className="settings-section-header">
          <h2 className="settings-section-title">Theme</h2>
          <p className="settings-section-description">
            Customize the look and feel of your dashboard
          </p>
        </div>
        <div className="settings-section-content">
          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Dark Mode</label>
              <p className="settings-item-description">
                Switch to dark theme for reduced eye strain
              </p>
            </div>
            <div className="settings-item-control">
              <div
                className={`toggle-switch ${isDarkMode ? "active" : ""}`}
                onClick={toggleDarkMode}
              >
                <div className="toggle-switch-handle"></div>
              </div>
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Accent Color</label>
              <p className="settings-item-description">
                Choose your preferred accent color
              </p>
            </div>
            <div className="settings-item-control">
              <select className="settings-select" defaultValue="blue">
                <option value="blue">Blue</option>
                <option value="purple">Purple</option>
                <option value="green">Green</option>
                <option value="orange">Orange</option>
                <option value="red">Red</option>
              </select>
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Sidebar Position</label>
              <p className="settings-item-description">
                Choose where the sidebar appears
              </p>
            </div>
            <div className="settings-item-control">
              <select className="settings-select" defaultValue="left">
                <option value="left">Left</option>
                <option value="right">Right</option>
              </select>
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <label className="settings-item-label">Compact Mode</label>
              <p className="settings-item-description">
                Reduce spacing for more content on screen
              </p>
            </div>
            <div className="settings-item-control">
              <div className="toggle-switch">
                <div className="toggle-switch-handle"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return renderProfileSection();
      case "preferences":
        return renderPreferencesSection();
      case "notifications":
        return renderNotificationsSection();
      case "security":
        return renderSecuritySection();
      case "appearance":
        return renderAppearanceSection();
      default:
        return renderProfileSection();
    }
  };

  return (
    <div className="page-container settings-page">
      <div className="page-header">
        <h1>Settings</h1>
        <p className="page-description">Manage your preferences and account</p>
      </div>

      <div className="page-content">
        <div className="settings-layout">
          {/* Settings Navigation */}
          <aside className="settings-nav">
            <h3 className="settings-nav-title">Settings</h3>
            <div className="settings-nav-list">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  className={`settings-nav-item ${
                    activeTab === item.id ? "active" : ""
                  }`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <span className="settings-nav-icon">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </aside>

          {/* Settings Content */}
          <main className="settings-content">{renderContent()}</main>
        </div>
      </div>
    </div>
  );
};

export default Settings;
