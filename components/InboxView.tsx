
import React from 'react';
import { Listing, Chat } from '../types';
import { MOCK_LISTINGS } from '../data';

interface InboxViewProps {
  chats: Chat[];
  onOpenChat: (listing: Listing) => void;
}

const InboxView: React.FC<InboxViewProps> = ({ chats, onOpenChat }) => {
  return (
    <div className="pb-24 min-h-screen bg-background-light dark:bg-background-dark">
      <header className="px-8 pt-8 pb-4">
        <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">Inbox</h1>
        <p className="text-slate-500 text-xs font-bold mt-1">Your conversations with sellers</p>
      </header>

      <main className="px-8">
        {chats.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="size-24 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-4xl text-slate-300">chat_bubble</span>
            </div>
            <h2 className="text-lg font-black text-slate-900 dark:text-slate-100">No messages yet</h2>
            <p className="text-sm text-slate-500 font-medium max-w-[200px] mt-2">
              Start a conversation with a seller to see your messages here.
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {chats.map(chat => {
              const listing = MOCK_LISTINGS.find(l => l.id === chat.listingId);
              if (!listing) return null;

              return (
                <button 
                  key={chat.listingId}
                  onClick={() => onOpenChat(listing)}
                  className="w-full flex items-center gap-4 py-4 border-b border-slate-100 dark:border-slate-800 text-left active:bg-slate-50 dark:active:bg-slate-800 transition-colors"
                >
                  <div className="relative shrink-0">
                    <div className="size-14 rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center">
                      <span className="material-symbols-outlined text-slate-400 text-xl">person</span>
                    </div>
                    {chat.unread && (
                      <div className="absolute top-0 right-0 size-4 bg-primary border-2 border-white dark:border-slate-900 rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <h3 className="font-black text-sm text-slate-900 dark:text-slate-100 truncate">{listing.seller.name}</h3>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{chat.timestamp}</span>
                    </div>
                    <p className="text-[11px] font-black text-primary uppercase tracking-widest mb-1 truncate">{listing.name}</p>
                    <p className={`text-xs truncate ${chat.unread ? 'text-slate-900 dark:text-slate-100 font-bold' : 'text-slate-500 font-medium'}`}>
                      {chat.lastMessage}
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-slate-300">chevron_right</span>
                </button>
              );
            })}
          </div>
        )}

        {chats.length > 0 && (
          <div className="mt-12 text-center opacity-30">
            <span className="material-symbols-outlined text-5xl">chat_bubble</span>
            <p className="text-[10px] font-black uppercase tracking-widest mt-2">End of messages</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default InboxView;
