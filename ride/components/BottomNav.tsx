
import React from 'react';
import { View } from '../types';

interface BottomNavProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, onViewChange }) => {
  // Hide on certain views
  if (activeView === 'DETAIL' || activeView === 'CHAT' || activeView === 'CHECKOUT' || activeView === 'SELL') return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-6 py-4 flex justify-between items-center z-30 max-w-[480px] mx-auto pb-8">
      <button 
        onClick={() => onViewChange('EXPLORE')}
        className={`flex flex-col items-center gap-1 transition-all ${activeView === 'EXPLORE' ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className={`material-symbols-outlined ${activeView === 'EXPLORE' ? 'filled' : ''}`}>home</span>
        <span className="text-[10px] font-black uppercase tracking-widest">Explore</span>
      </button>
      
      <button 
        onClick={() => onViewChange('SAVED')}
        className={`flex flex-col items-center gap-1 transition-all ${activeView === 'SAVED' ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className={`material-symbols-outlined ${activeView === 'SAVED' ? 'filled' : ''}`}>favorite</span>
        <span className="text-[10px] font-black uppercase tracking-widest">Saved</span>
      </button>

      {/* Floating Action Button - Connect to SELL view */}
      <button 
        onClick={() => onViewChange('SELL')}
        className="flex items-center justify-center -mt-12 bg-primary w-14 h-14 rounded-full shadow-2xl border-4 border-background-light dark:border-background-dark active:scale-90 transition-transform"
      >
        <span className="material-symbols-outlined text-slate-900 text-2xl font-black">add</span>
      </button>

      <button 
        onClick={() => onViewChange('INBOX')}
        className={`flex flex-col items-center gap-1 transition-all ${activeView === 'INBOX' ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className={`material-symbols-outlined ${activeView === 'INBOX' ? 'filled' : ''}`}>chat_bubble</span>
        <span className="text-[10px] font-black uppercase tracking-widest">Inbox</span>
      </button>

      <button 
        onClick={() => onViewChange('PROFILE')}
        className={`flex flex-col items-center gap-1 transition-all ${activeView === 'PROFILE' ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className={`material-symbols-outlined ${activeView === 'PROFILE' ? 'filled' : ''}`}>account_circle</span>
        <span className="text-[10px] font-black uppercase tracking-widest">Profile</span>
      </button>
    </nav>
  );
};

export default BottomNav;
