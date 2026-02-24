import React from 'react';

interface SettingsViewProps {
  title: string;
  onBack: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ title, onBack }) => {
  return (
    <div className="pb-24 min-h-screen bg-background-light dark:bg-background-dark">
      <header className="px-8 pt-8 pb-4 flex items-center gap-4">
        <button 
          onClick={onBack}
          className="size-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm border border-slate-100 dark:border-slate-700 active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">{title}</h1>
      </header>

      <main className="px-8 mt-8">
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 text-center border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-4xl text-primary">construction</span>
          </div>
          <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 mb-2">Under Construction</h2>
          <p className="text-sm text-slate-500 font-medium">
            We're currently refining the {title.toLowerCase()} experience. Check back soon!
          </p>
        </div>
      </main>
    </div>
  );
};

export default SettingsView;
