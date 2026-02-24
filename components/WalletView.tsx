import React from 'react';

interface WalletViewProps {
  onBack: () => void;
}

const WalletView: React.FC<WalletViewProps> = ({ onBack }) => {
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
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">Wallet</h1>
          <p className="text-slate-500 text-xs font-bold mt-0.5">Manage your funds and payments</p>
        </div>
      </header>

      <main className="px-8 space-y-6 mt-6">
        {/* Balance Card */}
        <div className="bg-primary p-6 rounded-[32px] shadow-xl shadow-primary/20 text-slate-900">
          <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Available Balance</p>
          <h2 className="text-4xl font-black mt-1">$1,240.50</h2>
          <div className="flex gap-3 mt-6">
            <button className="flex-1 bg-slate-900 text-white py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg">
              Add Funds
            </button>
            <button className="flex-1 bg-white/20 border border-slate-900/10 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest">
              Withdraw
            </button>
          </div>
        </div>

        {/* Payment Methods */}
        <section>
          <div className="flex justify-between items-center mb-4 px-1">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Payment Methods</h3>
            <button className="text-primary text-[10px] font-black uppercase tracking-widest">Add New</button>
          </div>
          <div className="space-y-3">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center gap-4">
              <div className="size-12 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
                <span className="material-symbols-outlined text-slate-400">credit_card</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-black text-slate-900 dark:text-slate-100">Visa •••• 4242</p>
                <p className="text-[10px] text-slate-400 font-bold">Expires 12/26</p>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded-full">Default</span>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center gap-4 opacity-60">
              <div className="size-12 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
                <span className="material-symbols-outlined text-slate-400">account_balance</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-black text-slate-900 dark:text-slate-100">Chase Bank •••• 8812</p>
                <p className="text-[10px] text-slate-400 font-bold">Checking Account</p>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Transactions */}
        <section>
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 px-1">Recent Transactions</h3>
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 overflow-hidden">
            {[
              { label: 'EcoRide Credit', date: 'Feb 22, 2024', amount: '+ $50.00', type: 'credit' },
              { label: 'Purchased E-Scooter', date: 'Feb 18, 2024', amount: '- $450.00', type: 'debit' },
              { label: 'Added Funds', date: 'Feb 15, 2024', amount: '+ $200.00', type: 'credit' },
            ].map((t, i) => (
              <div key={i} className="flex items-center justify-between p-4 border-b border-slate-50 dark:border-slate-700 last:border-0">
                <div>
                  <p className="text-sm font-black text-slate-900 dark:text-slate-100">{t.label}</p>
                  <p className="text-[10px] text-slate-400 font-bold">{t.date}</p>
                </div>
                <p className={`text-sm font-black ${t.type === 'credit' ? 'text-emerald-500' : 'text-slate-900 dark:text-slate-100'}`}>
                  {t.amount}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default WalletView;
