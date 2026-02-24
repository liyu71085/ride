import React from 'react';
import { Listing } from '../types';
import { MOCK_LISTINGS } from '../data';
import SmartImage from './SmartImage';

interface PurchasesViewProps {
  onBack: () => void;
  onOpenDetail: (listing: Listing) => void;
}

const PurchasesView: React.FC<PurchasesViewProps> = ({ onBack, onOpenDetail }) => {
  // Mocking some purchased items from the existing listings
  const purchasedItems = [MOCK_LISTINGS[0], MOCK_LISTINGS[5]];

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
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">My Purchases</h1>
          <p className="text-slate-500 text-xs font-bold mt-0.5">Track your orders and history</p>
        </div>
      </header>

      <main className="px-8 space-y-4 mt-4">
        {purchasedItems.map((item, idx) => (
          <div 
            key={item.id + idx}
            onClick={() => onOpenDetail(item)}
            className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 p-4 active:scale-[0.98] transition-all cursor-pointer"
          >
            <div className="flex gap-4">
              <div className="size-20 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 shrink-0">
                <SmartImage src={item.image} alt={item.name} className="w-full h-full" />
              </div>
              <div className="flex-1 flex flex-col justify-between py-0.5">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-black text-sm text-slate-900 dark:text-slate-100 leading-tight">{item.name}</h3>
                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-full">
                      Delivered
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold mt-1">Ordered on Feb {20 - idx}, 2024</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-slate-900 dark:text-slate-100 font-black text-sm">${item.price}</span>
                  <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">
                    View Receipt
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="pt-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full">
            <span className="material-symbols-outlined text-sm text-slate-400">info</span>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">End of history</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PurchasesView;
