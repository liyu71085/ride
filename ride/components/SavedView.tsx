
import React from 'react';
import { Listing } from '../types';

interface SavedViewProps {
  listings: Listing[];
  onOpenDetail: (listing: Listing) => void;
  onToggleSave: (id: string) => void;
  onGoExplore: () => void;
}

const SavedView: React.FC<SavedViewProps> = ({ 
  listings, 
  onOpenDetail, 
  onToggleSave,
  onGoExplore 
}) => {
  return (
    <div className="pb-24 min-h-screen bg-background-light dark:bg-background-dark">
      <header className="px-8 pt-8 pb-4">
        <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">Saved Rides</h1>
        <p className="text-slate-500 text-xs font-bold mt-1">Items you're keeping an eye on</p>
      </header>

      <main className="px-8">
        {listings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="size-24 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-4xl text-slate-300">favorite</span>
            </div>
            <h2 className="text-lg font-black text-slate-900 dark:text-slate-100">No saved items yet</h2>
            <p className="text-sm text-slate-500 font-medium max-w-[200px] mt-2 mb-8">
              Heart your favorite electric vehicles to keep them here.
            </p>
            <button 
              onClick={onGoExplore}
              className="bg-primary text-slate-900 px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/20 active:scale-95 transition-all"
            >
              Go Exploring
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 py-4">
            {listings.map(item => (
              <div 
                key={item.id}
                onClick={() => onOpenDetail(item)}
                className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 p-4 flex gap-4 active:scale-98 transition-all cursor-pointer"
              >
                <div className="relative size-24 shrink-0 rounded-2xl overflow-hidden bg-slate-300 dark:bg-slate-700 flex items-center justify-center">
                  <span className="material-symbols-outlined text-slate-400 opacity-50">image</span>
                  <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-primary text-[8px] font-black uppercase text-slate-900">
                    {item.year}
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-black text-sm text-slate-900 dark:text-slate-100 leading-tight pr-4">{item.name}</h3>
                      <button 
                        onClick={(e) => { e.stopPropagation(); onToggleSave(item.id); }}
                        className="text-rose-500 flex items-center justify-center"
                      >
                        <span className="material-symbols-outlined filled text-lg">favorite</span>
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold mt-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">location_on</span>
                      {item.location}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-primary font-black text-base">${item.price}</span>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 font-black">
                      <span className="material-symbols-outlined text-[12px] filled text-amber-400">star</span>
                      {item.rating}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default SavedView;
