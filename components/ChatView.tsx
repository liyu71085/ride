import React, { useState, useRef, useEffect } from 'react';
import { Listing, Message } from '../types';
import { getSellerResponse } from '../services/geminiService';
import SmartImage from './SmartImage';

interface ChatViewProps {
  listing: Listing;
  onBack: () => void;
  onSendMessage?: (text: string) => void;
}

const ChatView: React.FC<ChatViewProps> = ({ listing, onBack, onSendMessage }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'seller',
      text: `Hi! Are you interested in the ${listing.name}? It's in great condition, only used for commuting.`,
      timestamp: '10:42 AM'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: true
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);
    
    if (onSendMessage) {
      onSendMessage(inputText);
    }

    const history = messages.map(m => ({
      role: m.sender === 'user' ? 'user' as const : 'model' as const,
      parts: [{ text: m.text }]
    }));

    const response = await getSellerResponse(listing, inputText, history);
    
    setIsTyping(false);
    setMessages(prev => [...prev, {
      id: (Date.now() + 1).toString(),
      sender: 'seller',
      text: response || "I'm not sure about that. Let me check!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
  };

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-background-dark">
      <header className="flex items-center px-8 py-4 border-b border-slate-100 dark:border-slate-800 shrink-0 bg-white dark:bg-slate-900 z-10">
        <button onClick={onBack} className="size-10 flex items-center justify-center mr-2">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <div className="flex items-center gap-3 flex-1">
          <div className="relative">
            <div className="size-10 rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-400 text-lg">person</span>
            </div>
            <div className="absolute -bottom-1 -right-1 size-4 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900"></div>
          </div>
          <div>
            <h2 className="text-base font-black leading-tight">{listing.seller.name}</h2>
            <p className="text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px] filled">verified</span> Verified Seller
            </p>
          </div>
        </div>
        <button className="size-10 flex items-center justify-center">
          <span className="material-symbols-outlined">more_vert</span>
        </button>
      </header>

      <div className="px-8 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
        <div className="flex items-center gap-4 p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
          <SmartImage 
            src={listing.image} 
            alt="Thumbnail" 
            listingName={listing.name}
            className="w-16 h-16 rounded-xl shrink-0" 
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-black truncate">{listing.name}</h3>
            <p className="text-xs text-slate-500 font-bold mt-1">${listing.price} • Available</p>
            <button className="mt-2 px-3 py-1 border border-slate-200 dark:border-slate-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-colors">
              View Listing
            </button>
          </div>
          <span className="material-symbols-outlined text-slate-300">chevron_right</span>
        </div>
      </div>

      <main ref={scrollRef} className="flex-1 overflow-y-auto px-8 py-4 space-y-4 hide-scrollbar bg-background-light/30 dark:bg-background-dark/30">
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest text-center py-4 opacity-50">Conversation started today</p>
        
        {messages.map(msg => (
          <div key={msg.id} className={`flex items-end gap-3 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
            <div className="size-8 rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center shrink-0 mb-1">
              <span className="material-symbols-outlined text-slate-400 text-sm">person</span>
            </div>
            <div className={`flex flex-col gap-1 ${msg.sender === 'user' ? 'items-end' : ''}`}>
              <div className={`text-sm font-medium leading-relaxed px-4 py-3 shadow-sm ${
                msg.sender === 'user' 
                  ? 'bg-primary text-slate-900 rounded-2xl rounded-br-none' 
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl rounded-bl-none border border-slate-100 dark:border-slate-700/50'
              }`}>
                {msg.text}
              </div>
              <div className="flex items-center gap-1.5 px-1">
                <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{msg.timestamp}</span>
                {msg.sender === 'user' && (
                  <span className="material-symbols-outlined text-[14px] text-primary">done_all</span>
                )}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-3 self-start max-w-[85%]">
            <div className="size-8 rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center shrink-0 grayscale">
              <span className="material-symbols-outlined text-slate-400 text-sm">person</span>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 px-4 py-3 rounded-2xl rounded-bl-none animate-pulse">
              <div className="flex gap-1">
                <div className="size-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                <div className="size-1.5 bg-slate-400 rounded-full animate-bounce delay-100"></div>
                <div className="size-1.5 bg-slate-400 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="px-8 py-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pb-10">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-4">
          {['Is this available?', "What's your best price?", "Send location 📍", "Test ride?"].map(chip => (
            <button 
              key={chip}
              onClick={() => { setInputText(chip); }}
              className="shrink-0 px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="size-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
            <span className="material-symbols-outlined">add</span>
          </button>
          <div className="flex-1 relative">
            <input 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3 px-4 pr-12 text-sm focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-slate-100" 
              placeholder="Type a message..." 
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary">
              <span className="material-symbols-outlined">image</span>
            </button>
          </div>
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={`size-12 rounded-full flex items-center justify-center shadow-lg transition-all ${
              inputText.trim() ? 'bg-primary text-slate-900 shadow-primary/30 scale-100' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 scale-90'
            }`}
          >
            <span className="material-symbols-outlined font-black">send</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatView;
