import React, { useState, useRef } from 'react';
import { IMAGES } from '../assets';

import { View } from '../types';

interface ProfileViewProps {
  onNavigate: (view: View) => void;
  onOpenSettings: (title: string) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onNavigate, onOpenSettings }) => {
  const [name, setName] = useState('User Profile');
  const [profileImage, setProfileImage] = useState(IMAGES.user);
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(name);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleEditClick = () => {
    setIsEditing(true);
    setTempName(name);
  };

  const handleSave = () => {
    setName(tempName);
    setIsEditing(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleItemClick = (label: string) => {
    switch (label) {
      case 'My Purchases':
        onNavigate('PURCHASES');
        break;
      case 'Wallet & Payments':
        onNavigate('WALLET');
        break;
      case 'Account Settings':
        onNavigate('ACCOUNT_SETTINGS');
        break;
      case 'Help & Support':
        onOpenSettings(label);
        break;
      case 'Sign Out':
        if (confirm('Are you sure you want to sign out?')) {
          window.location.reload();
        }
        break;
      default:
        break;
    }
  };

  return (
    <div className="pb-24 min-h-screen bg-background-light dark:bg-background-dark">
      <header className="px-8 pt-8 pb-4 text-center">
        <div className="relative size-24 mx-auto mb-4">
          <div className="size-full rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center ring-4 ring-primary/20 shadow-xl">
            <span className="material-symbols-outlined text-slate-400 text-4xl">person</span>
          </div>
          <button 
            onClick={isEditing ? triggerFileInput : handleEditClick}
            className="absolute bottom-0 right-0 size-8 rounded-full bg-primary flex items-center justify-center text-slate-900 border-2 border-white dark:border-slate-800 shadow-md hover:scale-110 transition-transform"
          >
            <span className="material-symbols-outlined text-sm font-black">
              {isEditing ? 'add_a_photo' : 'edit'}
            </span>
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageChange} 
            className="hidden" 
            accept="image/*"
          />
        </div>
        
        {isEditing ? (
          <div className="space-y-3 max-w-[200px] mx-auto">
            <input 
              type="text" 
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border-2 border-primary rounded-xl px-3 py-1 text-center font-black text-slate-900 dark:text-slate-100 focus:outline-none"
              autoFocus
            />
            <div className="flex gap-2">
              <button 
                onClick={handleSave}
                className="flex-1 bg-primary text-slate-900 text-[10px] font-black uppercase tracking-widest py-2 rounded-lg shadow-sm"
              >
                Save
              </button>
              <button 
                onClick={() => setIsEditing(false)}
                className="flex-1 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-black uppercase tracking-widest py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-slate-100">{name}</h1>
            <p className="text-slate-500 text-xs font-bold mt-1">Verified Eco-Member since 2023</p>
          </>
        )}
      </header>

      <main className="px-8 mt-4 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Bought', val: '2' },
            { label: 'Sold', val: '0' },
            { label: 'Rating', val: '5.0' },
          ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 p-4 rounded-2xl text-center shadow-sm border border-slate-100 dark:border-slate-700">
              <p className="text-primary font-black text-lg">{stat.val}</p>
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
          {[
            { icon: 'shopping_bag', label: 'My Purchases' },
            { icon: 'account_balance_wallet', label: 'Wallet & Payments' },
            { icon: 'settings', label: 'Account Settings' },
            { icon: 'help', label: 'Help & Support' },
            { icon: 'logout', label: 'Sign Out', danger: true },
          ].map((item, i) => (
            <button 
              key={i}
              onClick={() => handleItemClick(item.label)}
              className={`w-full flex items-center justify-between p-4 border-b border-slate-50 dark:border-slate-700 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${item.danger ? 'text-rose-500' : 'text-slate-700 dark:text-slate-200'}`}
            >
              <div className="flex items-center gap-4">
                <span className={`material-symbols-outlined ${item.danger ? 'text-rose-500' : 'text-slate-400'}`}>{item.icon}</span>
                <span className="text-sm font-black uppercase tracking-widest text-[11px]">{item.label}</span>
              </div>
              <span className="material-symbols-outlined text-slate-300">chevron_right</span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ProfileView;
