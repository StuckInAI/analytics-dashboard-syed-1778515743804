import { useState } from 'react';
import styles from '@/pages/SettingsPage.module.css';

type SettingsTab = 'profile' | 'account' | 'notifications' | 'security';

type NotificationSetting = {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [notifications, setNotifications] = useState<NotificationSetting[]>([
    { id: 'email', label: 'Email Notifications', description: 'Receive emails about account activity', enabled: true },
    { id: 'push', label: 'Push Notifications', description: 'Browser push notifications for alerts', enabled: false },
    { id: 'sms', label: 'SMS Notifications', description: 'Text messages for critical alerts', enabled: false },
    { id: 'marketing', label: 'Marketing Emails', description: 'Product updates and newsletters', enabled: true },
    { id: 'reports', label: 'Weekly Reports', description: 'Summary of your dashboard metrics', enabled: true },
  ]);

  const toggleNotification = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n))
    );
  };

  const tabs: { key: SettingsTab; label: string }[] = [
    { key: 'profile', label: 'Profile' },
    { key: 'account', label: 'Account' },
    { key: 'notifications', label: 'Notifications' },
    { key: 'security', label: 'Security' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={styles.tab}
            data-active={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.body}>
        {activeTab === 'profile' && (
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Profile Settings</h2>
              <p className={styles.sectionDesc}>Update your personal information.</p>
            </div>
            <div className={styles.avatarRow}>
              <div className={styles.bigAvatar}>JD</div>
              <div>
                <button className={styles.uploadBtn}>Upload Photo</button>
                <p className={styles.hint}>JPG, PNG or GIF. Max size 2MB.</p>
              </div>
            </div>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>First Name</label>
                <input defaultValue="John" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Last Name</label>
                <input defaultValue="Doe" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Email</label>
                <input defaultValue="john@example.com" type="email" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Phone</label>
                <input defaultValue="+1 (555) 123-4567" className={styles.input} />
              </div>
              <div className={styles.formGroupFull}>
                <label className={styles.label}>Bio</label>
                <textarea
                  defaultValue="Administrator at Nexus Dashboard."
                  rows={3}
                  className={styles.textarea}
                />
              </div>
            </div>
            <div className={styles.formActions}>
              <button className={styles.cancelBtn}>Cancel</button>
              <button className={styles.saveBtn}>Save Changes</button>
            </div>
          </div>
        )}

        {activeTab === 'account' && (
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Account Settings</h2>
              <p className={styles.sectionDesc}>Manage your account preferences.</p>
            </div>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Username</label>
                <input defaultValue="johndoe" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Language</label>
                <select className={styles.select} defaultValue="en">
                  <option value="en">English</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="es">Spanish</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Timezone</label>
                <select className={styles.select} defaultValue="utc">
                  <option value="utc">UTC</option>
                  <option value="est">EST (UTC-5)</option>
                  <option value="pst">PST (UTC-8)</option>
                  <option value="cet">CET (UTC+1)</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Date Format</label>
                <select className={styles.select} defaultValue="mm/dd/yyyy">
                  <option value="mm/dd/yyyy">MM/DD/YYYY</option>
                  <option value="dd/mm/yyyy">DD/MM/YYYY</option>
                  <option value="yyyy-mm-dd">YYYY-MM-DD</option>
                </select>
              </div>
            </div>
            <div className={styles.formActions}>
              <button className={styles.cancelBtn}>Cancel</button>
              <button className={styles.saveBtn}>Save Changes</button>
            </div>
            <div className={styles.dangerZone}>
              <h3 className={styles.dangerTitle}>Danger Zone</h3>
              <div className={styles.dangerRow}>
                <div>
                  <p className={styles.dangerLabel}>Delete Account</p>
                  <p className={styles.dangerDesc}>Permanently remove your account and all data.</p>
                </div>
                <button className={styles.deleteBtn}>Delete Account</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Notification Preferences</h2>
              <p className={styles.sectionDesc}>Choose how and when you receive notifications.</p>
            </div>
            <div className={styles.notificationList}>
              {notifications.map((n) => (
                <div key={n.id} className={styles.notificationItem}>
                  <div>
                    <p className={styles.notificationLabel}>{n.label}</p>
                    <p className={styles.notificationDesc}>{n.description}</p>
                  </div>
                  <button
                    className={styles.toggle}
                    data-enabled={n.enabled}
                    onClick={() => toggleNotification(n.id)}
                    aria-label={`Toggle ${n.label}`}
                  >
                    <span className={styles.toggleThumb} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Security Settings</h2>
              <p className={styles.sectionDesc}>Keep your account safe and secure.</p>
            </div>
            <div className={styles.formGrid}>
              <div className={styles.formGroupFull}>
                <label className={styles.label}>Current Password</label>
                <input type="password" placeholder="Enter current password" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>New Password</label>
                <input type="password" placeholder="Enter new password" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Confirm Password</label>
                <input type="password" placeholder="Confirm new password" className={styles.input} />
              </div>
            </div>
            <div className={styles.formActions}>
              <button className={styles.cancelBtn}>Cancel</button>
              <button className={styles.saveBtn}>Update Password</button>
            </div>
            <div className={styles.securityInfo}>
              <h3 className={styles.securityInfoTitle}>Two-Factor Authentication</h3>
              <p className={styles.securityInfoDesc}>
                Add an extra layer of security to your account by enabling 2FA.
              </p>
              <button className={styles.enable2faBtn}>Enable 2FA</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
