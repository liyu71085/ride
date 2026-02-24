
import React, { useState } from 'react';
import { Listing } from '../types';

interface CheckoutViewProps {
  listing: Listing;
  onBack: () => void;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ listing, onBack }) => {
  const [method, setMethod] = useState<'home' | 'pickup'>('home');
  const [payment, setPayment] = useState<'alipay' | 'wechat' | 'card'>('alipay');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = listing.price;
  const deliveryFee = method === 'home' ? 15 : 0;
  const serviceFee = 5.50;
  const total = subtotal + deliveryFee + serviceFee;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      alert('Payment successful! Your order has been placed.');
      setIsProcessing(false);
      onBack();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-background-dark flex flex-col">
      <header className="flex items-center px-8 py-4 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-10">
        <button onClick={onBack} className="size-10 flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="flex-1 text-center pr-10 text-lg font-black tracking-tight">Secure Checkout</h2>
      </header>

      <main className="px-8 py-4 space-y-8 flex-1 pb-40">
        {/* Summary */}
        <section>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Order Summary</h3>
          <div className="flex gap-4 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
            <div className="size-20 rounded-xl bg-slate-300 dark:bg-slate-700 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-slate-400">image</span>
            </div>
            <div className="flex-1 py-1">
              <h4 className="font-black text-slate-900 dark:text-slate-100">{listing.name}</h4>
              <p className="text-xs text-slate-500 font-bold mt-1">{listing.condition} • {listing.year} Model</p>
              <p className="text-primary font-black mt-2">${listing.price.toFixed(2)}</p>
            </div>
          </div>
        </section>

        {/* Method */}
        <section>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Delivery Method</h3>
          <div className="bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl flex">
            <button 
              onClick={() => setMethod('home')}
              className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${method === 'home' ? 'bg-white dark:bg-slate-800 text-primary shadow-sm' : 'text-slate-500'}`}
            >
              Home Delivery
            </button>
            <button 
              onClick={() => setMethod('pickup')}
              className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${method === 'pickup' ? 'bg-white dark:bg-slate-800 text-primary shadow-sm' : 'text-slate-500'}`}
            >
              Local Pickup
            </button>
          </div>
          <div className="mt-4 p-4 rounded-2xl bg-primary/5 border border-primary/20 flex gap-4">
            <span className="material-symbols-outlined text-primary">location_on</span>
            <div className="text-[11px] font-bold">
              <p className="text-slate-900 dark:text-slate-100 uppercase tracking-widest mb-0.5">{method === 'home' ? 'Shipping to' : 'Pickup from'}</p>
              <p className="text-slate-500">{method === 'home' ? '241 California St, San Francisco, CA 94111' : '150 1st Ave, Brooklyn, NY 11211'}</p>
            </div>
          </div>
        </section>

        {/* Payment */}
        <section className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Payment Option</h3>
          {[
            { id: 'alipay', name: 'Alipay', desc: 'Fast and secure mobile payment', icon: 'account_balance_wallet', color: 'bg-blue-50 text-blue-600' },
            { id: 'wechat', name: 'WeChat Pay', desc: 'Connect your social wallet', icon: 'chat_bubble', color: 'bg-green-50 text-green-600' },
            { id: 'card', name: 'Credit / Debit Card', desc: 'Visa ending in •••• 4242', icon: 'credit_card', color: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300' },
          ].map(p => (
            <label 
              key={p.id}
              onClick={() => setPayment(p.id as any)}
              className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                payment === p.id ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/30'
              }`}
            >
              <div className={`size-10 rounded-xl flex items-center justify-center shrink-0 ${p.color}`}>
                <span className="material-symbols-outlined font-bold">{p.icon}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-black tracking-tight">{p.name}</p>
                <p className="text-[11px] font-bold text-slate-500">{p.desc}</p>
              </div>
              <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-all ${
                payment === p.id ? 'border-primary bg-primary' : 'border-slate-200 dark:border-slate-700'
              }`}>
                {payment === p.id && <div className="size-2 bg-white rounded-full"></div>}
              </div>
            </label>
          ))}
        </section>

        {/* Totals */}
        <section className="bg-slate-50 dark:bg-slate-900/30 p-5 rounded-2xl space-y-3">
          <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-slate-500">
            <span>Subtotal</span>
            <span className="text-slate-900 dark:text-slate-100">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-slate-500">
            <span>Delivery Fee</span>
            <span className="text-slate-900 dark:text-slate-100">${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-slate-500">
            <span>Service Fee</span>
            <span className="text-slate-900 dark:text-slate-100">${serviceFee.toFixed(2)}</span>
          </div>
          <div className="h-px bg-slate-200 dark:bg-slate-800 my-2"></div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-black uppercase tracking-widest">Total</span>
            <span className="text-2xl font-black text-primary">${total.toFixed(2)}</span>
          </div>
        </section>

        <div className="flex items-center justify-center gap-2 py-4">
          <span className="material-symbols-outlined text-slate-400 text-sm">verified_user</span>
          <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">SSL Encrypted Secure Transaction</p>
        </div>
      </main>

      {/* Sticky CTA */}
      <footer className="fixed bottom-0 left-0 right-0 px-8 py-5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 pb-10 max-w-[480px] mx-auto z-20">
        <button 
          onClick={handlePay}
          disabled={isProcessing}
          className="w-full h-16 bg-primary text-slate-900 font-black text-lg uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-50"
        >
          {isProcessing ? (
            <div className="size-6 border-4 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>
              <span className="material-symbols-outlined">lock</span>
              Confirm & Pay ${total.toFixed(2)}
            </>
          )}
        </button>
      </footer>
    </div>
  );
};

export default CheckoutView;
