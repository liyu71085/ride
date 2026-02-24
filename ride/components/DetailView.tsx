import React from 'react';
import { Listing } from '../types';
import SmartImage from './SmartImage';
import { IMAGES } from '../assets';

interface DetailViewProps {
  listing: Listing;
  onBack: () => void;
  onChat: () => void;
  onBuy: () => void;
  isSaved: boolean;
  onToggleSave: () => void;
}

const DetailView: React.FC<DetailViewProps> = ({ 
  listing, 
  onBack, 
  onChat, 
  onBuy,
  isSaved,
  onToggleSave
}) => {
  return (
    <div className="pb-32 bg-white dark:bg-background-dark">
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 max-w-[480px] mx-auto pointer-events-none">
        <button 
          onClick={onBack}
          className="pointer-events-auto flex items-center justify-center size-10 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-lg"
        >
          <span className="material-symbols-outlined text-slate-900 dark:text-white">arrow_back</span>
        </button>
        <div className="flex gap-3 pointer-events-auto">
          <button className="flex items-center justify-center size-10 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-lg">
            <span className="material-symbols-outlined text-slate-900 dark:text-white">share</span>
          </button>
          <button 
            onClick={onToggleSave}
            className="flex items-center justify-center size-10 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-lg"
          >
            <span className={`material-symbols-outlined ${isSaved ? 'text-rose-500 filled' : 'text-slate-900 dark:text-white'}`}>favorite</span>
          </button>
        </div>
      </nav>

      <section className="relative w-full aspect-[4/5] bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <SmartImage 
          src={listing.image} 
          alt={listing.name} 
          listingName={listing.name}
          description={listing.description}
          className="w-full h-full" 
        />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-sm">
          <div className="size-2 rounded-full bg-primary"></div>
          <div className="size-2 rounded-full bg-white/50"></div>
          <div className="size-2 rounded-full bg-white/50"></div>
          <div className="size-2 rounded-full bg-white/50"></div>
        </div>
        <div className="absolute bottom-6 right-4 px-3 py-1 rounded-lg bg-black/40 backdrop-blur-md text-white text-[10px] font-black tracking-widest">
          1 / 8
        </div>
      </section>

      <div className="px-8 pt-6 space-y-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-[9px] font-black uppercase tracking-widest">Verified Listing</span>
            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[9px] font-black uppercase tracking-widest">{listing.condition}</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">{listing.name}</h1>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-black text-primary">${listing.price.toFixed(2)}</span>
            {listing.originalPrice && (
              <span className="text-slate-400 line-through text-sm font-bold">${listing.originalPrice.toFixed(2)}</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Range', val: listing.range, icon: 'battery_charging_full' },
            { label: 'Max Speed', val: listing.maxSpeed, icon: 'speed' },
            { label: 'Age', val: listing.age, icon: 'calendar_today' },
            { label: 'Odometer', val: `${listing.miles} km`, icon: 'route' },
          ].map((spec, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-3">
              <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-primary">{spec.icon}</span>
              </div>
              <div>
                <p className="text-[9px] uppercase text-slate-500 font-black tracking-widest mb-0.5">{spec.label}</p>
                <p className="font-extrabold text-sm text-slate-900 dark:text-slate-100">{spec.val}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-black tracking-tight">About this {listing.type}</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm font-medium">
            {listing.description}
            <button className="text-primary font-black ml-1">Read more</button>
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="size-12 rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center ring-2 ring-primary/20">
                <span className="material-symbols-outlined text-slate-400 text-xl">person</span>
              </div>
              {listing.seller.verified && (
                <div className="absolute -bottom-1 -right-1 size-5 rounded-full bg-primary flex items-center justify-center border-2 border-white dark:border-slate-900">
                  <span className="material-symbols-outlined text-[10px] text-white font-black">verified</span>
                </div>
              )}
            </div>
            <div>
              <h4 className="font-black text-sm text-slate-900 dark:text-slate-100">{listing.seller.name}</h4>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-amber-400 filled">star</span>
                <span className="text-[11px] font-black">{listing.seller.rating}</span>
                <span className="text-[11px] text-slate-500 font-bold">({listing.seller.reviewsCount} reviews)</span>
              </div>
            </div>
          </div>
          <button className="text-primary text-[10px] font-black uppercase tracking-widest px-3 py-1.5 border-2 border-primary rounded-xl hover:bg-primary hover:text-slate-900 transition-all">
            Profile
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black tracking-tight">Location</h3>
            <span className="text-slate-500 text-[11px] font-black uppercase tracking-widest">{listing.location} • 2.4 miles</span>
          </div>
          <div className="w-full h-44 rounded-2xl overflow-hidden relative shadow-inner bg-slate-200 dark:bg-slate-800">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-12 rounded-full bg-primary/30 flex items-center justify-center animate-pulse">
                <div className="size-4 rounded-full bg-primary border-2 border-white shadow-xl"></div>
              </div>
            </div>
            <button className="absolute bottom-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">map</span> Open Maps
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 border border-slate-100 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900/30">
          <span className="material-symbols-outlined text-primary text-3xl">security</span>
          <div className="flex-1">
            <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-slate-100 mb-1">Secure Transaction</h5>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold leading-tight">Your funds are held in escrow until you confirm the ride's condition upon pickup.</p>
          </div>
        </div>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 px-8 pt-4 pb-10 max-w-[480px] mx-auto">
        <div className="flex items-center gap-4">
          <button 
            onClick={onChat}
            className="flex-1 h-16 rounded-2xl border-2 border-primary text-primary font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary/5 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined">chat_bubble</span> Chat
          </button>
          <button 
            onClick={onBuy}
            className="flex-[1.5] h-16 rounded-2xl bg-primary text-slate-900 font-black text-lg uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-primary/20 hover:opacity-95 active:scale-95 transition-all"
          >
            Buy Now
          </button>
        </div>
      </footer>
    </div>
  );
};

export default DetailView;
