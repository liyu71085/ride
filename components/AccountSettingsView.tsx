import React, { useState } from 'react';

interface AccountSettingsViewProps {
  onBack: () => void;
  onOpenSettings: (title: string) => void;
}

const AccountSettingsView: React.FC<AccountSettingsViewProps> = ({ onBack, onOpenSettings }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [locationSharing, setLocationSharing] = useState(true);

  const SettingItem = ({ icon, label, sublabel, action, onClick }: { icon: string, label: string, sublabel?: string, action?: React.ReactNode, onClick?: () => void }) => {
    const Container = action ? 'div' : 'button';
    return (
      <Container 
        onClick={onClick}
        className={`w-full flex items-center justify-between p-4 bg-white dark:bg-slate-800 border-b border-slate-50 dark:border-slate-700 last:border-0 text-left ${!action ? 'active:bg-slate-50 dark:active:bg-slate-700/50 transition-colors cursor-pointer' : ''}`}
      >
        <div className="flex items-center gap-4">
          <div className="size-10 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
            <span className="material-symbols-outlined text-slate-400">{icon}</span>
          </div>
          <div>
            <p className="text-sm font-black text-slate-900 dark:text-slate-100">{label}</p>
            {sublabel && <p className="text-[10px] text-slate-400 font-bold">{sublabel}</p>}
          </div>
        </div>
        {action || <span className="material-symbols-outlined text-slate-300">chevron_right</span>}
      </Container>
    );
  };

  const Toggle = ({ enabled, onToggle }: { enabled: boolean, onToggle: () => void }) => (
    <button 
      onClick={onToggle}
      className={`w-10 h-6 rounded-full transition-colors relative ${enabled ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
    >
      <div className={`absolute top-1 size-4 rounded-full bg-white shadow-sm transition-all ${enabled ? 'left-5' : 'left-1'}`}></div>
    </button>
  );

  return (
    <div className="pb-24 min-h-screen bg-background-light dark:bg-background-dark">
      <header className="px-8 pt-8 pb-4 flex items-center gap-4">
        <button 
          onClick={onBack}
          className="size-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm border border-slate-100 dark:border-slate-700 active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">Account Settings</h1>
          <p className="text-slate-500 text-xs font-bold mt-0.5">Manage your profile and preferences</p>
        </div>
      </header>

      <main className="px-8 mt-6 space-y-8">
        {/* Personal Info */}
        <section>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 px-1">Personal Information</h3>
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 overflow-hidden shadow-sm">
            <SettingItem icon="person" label="Profile Details" sublabel="Name, email, and phone" onClick={() => onOpenSettings('Profile Details')} />
            <SettingItem icon="lock" label="Password & Security" sublabel="Update your security settings" onClick={() => onOpenSettings('Password & Security')} />
            <SettingItem icon="verified_user" label="Identity Verification" sublabel="Verification status: Verified" onClick={() => onOpenSettings('Identity Verification')} />
          </div>
        </section>

        {/* Preferences */}
        <section>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 px-1">Preferences</h3>
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 overflow-hidden shadow-sm">
            <SettingItem 
              icon="notifications" 
              label="Push Notifications" 
              sublabel="Alerts for messages and deals" 
              action={<Toggle enabled={notifications} onToggle={() => setNotifications(!notifications)} />} 
            />
            <SettingItem 
              icon="dark_mode" 
              label="Dark Mode" 
              sublabel="Switch to dark theme" 
              action={<Toggle enabled={darkMode} onToggle={() => setDarkMode(!darkMode)} />} 
            />
            <SettingItem 
              icon="location_on" 
              label="Location Sharing" 
              sublabel="Help sellers find you" 
              action={<Toggle enabled={locationSharing} onToggle={() => setLocationSharing(!locationSharing)} />} 
            />
          </div>
        </section>

        {/* Support & Legal */}
        <section>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 px-1">Support & Legal</h3>
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 overflow-hidden shadow-sm">
            <SettingItem icon="description" label="Terms of Service" onClick={() => onOpenSettings('Terms of Service')} />
            <SettingItem icon="shield" label="Privacy Policy" onClick={() => onOpenSettings('Privacy Policy')} />
            <SettingItem icon="delete" label="Delete Account" onClick={() => onOpenSettings('Delete Account')} />
          </div>
        </section>

        <div className="pt-4 pb-8 text-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">EcoRide v2.4.0</p>
        </div>
      </main>
    </div>
  );
};

export default AccountSettingsView;
