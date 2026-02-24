
import React, { useState } from 'react';

interface SellViewProps {
  onBack: () => void;
  onSuccess: () => void;
}

const SellView: React.FC<SellViewProps> = ({ onBack, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-background-dark flex flex-col">
      <header className="flex items-center px-8 py-4 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-10">
        <button onClick={onBack} className="size-10 flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="flex-1 text-center pr-10 text-lg font-black tracking-tight">Create Listing</h2>
      </header>

      <main className="px-8 py-5 flex-1 space-y-8 overflow-y-auto pb-32">
        {/* Photo Upload Section */}
        <section>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Photos</h3>
          <div className="grid grid-cols-3 gap-3">
            <button className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-all group">
              <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform">add_a_photo</span>
              <span className="text-[9px] font-black uppercase tracking-widest mt-2">Add Cover</span>
            </button>
            <div className="aspect-square rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-200 dark:text-slate-700">image</span>
            </div>
            <div className="aspect-square rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-200 dark:text-slate-700">image</span>
            </div>
          </div>
        </section>

        {/* Basic Info */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Details</h3>
            
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Vehicle Name</label>
              <input 
                required
                className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl py-4 px-5 text-sm focus:ring-2 focus:ring-primary/50 font-bold"
                placeholder="e.g. Segway Ninebot Max G30"
              />
            </div>

            <div className="flex gap-4">
              <div className="flex-1 space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Price ($)</label>
                <input 
                  required
                  type="number"
                  className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl py-4 px-5 text-sm focus:ring-2 focus:ring-primary/50 font-bold"
                  placeholder="500"
                />
              </div>
              <div className="flex-1 space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Year</label>
                <select className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl py-4 px-5 text-sm focus:ring-2 focus:ring-primary/50 font-bold appearance-none">
                  <option>2024</option>
                  <option>2023</option>
                  <option>2022</option>
                  <option>2021</option>
                  <option>Older</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Category</label>
              <div className="grid grid-cols-3 gap-2">
                {['Scooter', 'E-Bike', 'Moped'].map(cat => (
                  <button 
                    key={cat}
                    type="button"
                    className="py-3 rounded-xl border-2 border-slate-100 dark:border-slate-800 text-[10px] font-black uppercase tracking-widest hover:border-primary hover:text-primary transition-all"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Description</label>
              <textarea 
                rows={4}
                className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl py-4 px-5 text-sm focus:ring-2 focus:ring-primary/50 font-medium leading-relaxed"
                placeholder="Tell buyers about range, condition, battery health..."
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 flex gap-4">
            <span className="material-symbols-outlined text-amber-500">info</span>
            <p className="text-[10px] font-bold text-amber-700 dark:text-amber-400 leading-tight">
              By posting, you agree to our Marketplace Policy. Your listing will be reviewed for safety compliance.
            </p>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full h-16 bg-primary text-slate-900 font-black text-lg uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="size-6 border-4 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              'Post Listing'
            )}
          </button>
        </form>
      </main>
    </div>
  );
};

export default SellView;
