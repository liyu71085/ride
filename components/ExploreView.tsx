import React, { useState } from 'react';
import { Listing } from '../types';
import { QuickFilter } from '../App';
import SmartImage from './SmartImage';
import FilterDrawer from './FilterDrawer';

interface ExploreViewProps {
  listings: Listing[];
  onOpenDetail: (listing: Listing) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeType: string | null;
  setActiveType: (t: string | null) => void;
  activeQuickFilter: QuickFilter;
  setActiveQuickFilter: (f: QuickFilter) => void;
  savedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onSell: () => void;
}

const CATEGORIES = [
  { id: 'scooter', name: 'Scooters', icon: 'electric_scooter' },
  { id: 'ebike', name: 'E-Bikes', icon: 'pedal_bike' },
  { id: 'moped', name: 'Mopeds', icon: 'moped' },
  { id: 'part', name: 'Parts', icon: 'battery_charging_full' },
  { id: 'gear', name: 'Gear', icon: 'safety_check' },
];

const ExploreView: React.FC<ExploreViewProps> = ({ 
  listings, 
  onOpenDetail, 
  searchQuery, 
  setSearchQuery,
  activeType,
  setActiveType,
  activeQuickFilter,
  setActiveQuickFilter,
  savedIds,
  onToggleSave,
  onSell
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleQuickFilterClick = (filter: QuickFilter) => {
    if (filter === 'nearby') {
      navigator.geolocation.getCurrentPosition(
        () => setActiveQuickFilter(activeQuickFilter === 'nearby' ? null : 'nearby'),
        (err) => {
          console.warn("Location access denied", err);
          setActiveQuickFilter(activeQuickFilter === 'nearby' ? null : 'nearby');
        }
      );
    } else {
      setActiveQuickFilter(activeQuickFilter === filter ? null : filter);
    }
  };

  const getChipClass = (id: QuickFilter) => {
    const isActive = activeQuickFilter === id;
    if (isActive) {
      return "bg-primary text-slate-900 px-4 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 shrink-0 shadow-md shadow-primary/20 transition-all scale-105";
    }
    return "bg-slate-100 dark:bg-slate-800 border border-transparent px-4 py-2 rounded-full text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0 shadow-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-all";
  };

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-6 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">Welcome back</span>
            <h1 className="text-2xl font-extrabold tracking-tight">Find your ride</h1>
          </div>
          <button className="relative p-2 bg-white dark:bg-slate-800 rounded-full shadow-sm">
            <span className="material-symbols-outlined text-slate-700 dark:text-slate-300">notifications</span>
            <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
          </button>
        </div>

        <div className="relative flex items-center gap-2 mb-2">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              className="w-full bg-white dark:bg-slate-800 border-none rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary shadow-sm" 
              placeholder="Search electric scooters & bikes" 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setIsFilterOpen(true)}
            className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:bg-slate-50 transition-colors"
          >
            <span className="material-symbols-outlined text-slate-700 dark:text-slate-300">tune</span>
          </button>
        </div>
      </header>

      <FilterDrawer 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)} 
        onApply={() => setIsFilterOpen(false)} 
      />

      <main className="px-6">
        <section className="py-4">
          <button 
            onClick={onSell}
            className="w-full bg-primary hover:opacity-95 active:scale-[0.98] transition-all p-4 rounded-2xl flex items-center justify-between shadow-lg shadow-primary/20"
          >
            <div className="flex items-center gap-3">
              <div className="bg-slate-900 rounded-full p-2 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-xl font-bold">add</span>
              </div>
              <div className="text-left">
                <p className="font-bold text-slate-900 leading-tight">Sell Your Bike</p>
                <p className="text-[10px] text-slate-800 opacity-80 font-semibold uppercase tracking-wider">Turn your old EV into cash today</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-900">chevron_right</span>
          </button>
        </section>

        <section className="py-4">
          <h3 className="text-lg font-extrabold mb-4 tracking-tight">Categories</h3>
          <div className="flex overflow-x-auto gap-4 hide-scrollbar py-2">
            {CATEGORIES.map(cat => (
              <button 
                key={cat.id} 
                onClick={() => setActiveType(activeType === cat.id ? null : cat.id)}
                className={`flex flex-col items-center gap-2 shrink-0 group transition-all ${activeType === cat.id ? 'scale-110' : 'hover:scale-105'}`}
              >
                <div className={`size-16 rounded-2xl flex items-center justify-center shadow-md border transition-all ${
                  activeType === cat.id 
                    ? 'bg-primary border-primary text-slate-900' 
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-500'
                }`}>
                  <span className={`material-symbols-outlined text-3xl ${activeType === cat.id ? 'font-bold' : ''}`}>{cat.icon}</span>
                </div>
                <span className={`text-[11px] font-black uppercase tracking-widest ${activeType === cat.id ? 'text-primary' : 'text-slate-500'}`}>{cat.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="py-4 flex items-center gap-2 overflow-x-auto hide-scrollbar">
          <button onClick={() => handleQuickFilterClick('nearby')} className={getChipClass('nearby')}>
            <span className={`material-symbols-outlined text-sm font-bold ${activeQuickFilter === 'nearby' ? 'filled' : ''}`}>near_me</span> Nearby
          </button>
          <button onClick={() => handleQuickFilterClick('under500')} className={getChipClass('under500')}>Under $500</button>
          <button onClick={() => handleQuickFilterClick('topRated')} className={getChipClass('topRated')}>Top Rated</button>
          <button onClick={() => handleQuickFilterClick('latest')} className={getChipClass('latest')}>Latest</button>
        </section>

        <section className="py-2 grid grid-cols-2 gap-4">
          {listings.map(item => (
            <div 
              key={item.id} 
              onClick={() => onOpenDetail(item)}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 group active:scale-95 transition-transform cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                <SmartImage 
                  src={item.image} 
                  alt={item.name} 
                  listingName={item.name}
                  description={item.description}
                  className="w-full h-full group-hover:scale-110 transition-transform duration-500" 
                />
                <button 
                  onClick={(e) => { e.stopPropagation(); onToggleSave(item.id); }}
                  className="absolute top-2 right-2 size-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur rounded-full flex items-center justify-center shadow-md z-10"
                >
                  <span className={`material-symbols-outlined text-base ${savedIds.has(item.id) ? 'text-rose-500 filled' : 'text-slate-400'}`}>favorite</span>
                </button>
                {item.badge && (
                  <div className={`absolute bottom-2 left-2 backdrop-blur text-white text-[9px] px-2 py-1 rounded font-black uppercase tracking-wider ${
                    item.badge === 'Hot Deal' ? 'bg-rose-500/90' : 'bg-slate-900/60'
                  }`}>
                    {item.badge}
                  </div>
                )}
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-sm truncate text-slate-900 dark:text-slate-100">{item.name}</h4>
                  <div className="flex items-center text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-medium">
                    <span className="material-symbols-outlined text-xs mr-1">location_on</span>
                    {item.location}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-primary font-black text-lg">${item.price}</span>
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded font-bold uppercase tracking-widest">{item.year}</span>
                </div>
              </div>
            </div>
          ))}
          {listings.length === 0 && (
            <div className="col-span-2 py-20 text-center text-slate-500">
              <span className="material-symbols-outlined text-5xl opacity-20 mb-2">search_off</span>
              <p className="font-black text-sm uppercase tracking-widest">No results found</p>
              <p className="text-xs mt-1">Try adjusting your filters</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default ExploreView;
