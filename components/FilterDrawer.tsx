import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: () => void;
}

const FilterDrawer: React.FC<FilterDrawerProps> = ({ isOpen, onClose, onApply }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-[85%] max-w-[400px] bg-white dark:bg-slate-900 shadow-2xl z-[101] flex flex-col"
          >
            <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-slate-100">Filters</h2>
              <button 
                onClick={onClose}
                className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 active:scale-90 transition-transform"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Price Range */}
              <section>
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Price Range</h3>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Min</label>
                    <input 
                      type="number" 
                      placeholder="$0"
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Max</label>
                    <input 
                      type="number" 
                      placeholder="$5,000"
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </section>

              {/* Condition */}
              <section>
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Condition</h3>
                <div className="grid grid-cols-2 gap-2">
                  {['New', 'Like New', 'Excellent', 'Good', 'Fair'].map(cond => (
                    <button 
                      key={cond}
                      className="px-4 py-3 rounded-xl border border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary transition-colors text-left"
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </section>

              {/* Year */}
              <section>
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Year</h3>
                <select className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-primary appearance-none">
                  <option>Any Year</option>
                  <option>2024</option>
                  <option>2023</option>
                  <option>2022</option>
                  <option>2021 & Older</option>
                </select>
              </section>

              {/* Sort By */}
              <section>
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Sort By</h3>
                <div className="space-y-2">
                  {['Newest First', 'Price: Low to High', 'Price: High to Low', 'Top Rated'].map(sort => (
                    <label key={sort} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
                      <input type="radio" name="sort" className="size-4 accent-primary" />
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{sort}</span>
                    </label>
                  ))}
                </div>
              </section>
            </div>

            <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex gap-4">
              <button 
                onClick={onClose}
                className="flex-1 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-500 bg-slate-100 dark:bg-slate-800 active:scale-95 transition-transform"
              >
                Clear
              </button>
              <button 
                onClick={onApply}
                className="flex-2 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-900 bg-primary shadow-lg shadow-primary/20 active:scale-95 transition-transform"
              >
                Apply Filters
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FilterDrawer;
