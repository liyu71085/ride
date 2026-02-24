
import React, { useState, useMemo, useEffect } from 'react';
import { View, Listing, Message, Chat } from './types';
import { MOCK_LISTINGS } from './data';
import ExploreView from './components/ExploreView';
import DetailView from './components/DetailView';
import ChatView from './components/ChatView';
import CheckoutView from './components/CheckoutView';
import SavedView from './components/SavedView';
import ProfileView from './components/ProfileView';
import InboxView from './components/InboxView';
import SellView from './components/SellView';
import PurchasesView from './components/PurchasesView';
import SettingsView from './components/SettingsView';
import WalletView from './components/WalletView';
import AccountSettingsView from './components/AccountSettingsView';
import BottomNav from './components/BottomNav';

export type QuickFilter = 'nearby' | 'under500' | 'topRated' | 'latest' | null;

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('EXPLORE');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string | null>(null);
  const [activeQuickFilter, setActiveQuickFilter] = useState<QuickFilter>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [settingsTitle, setSettingsTitle] = useState('');
  const [settingsBackView, setSettingsBackView] = useState<View>('PROFILE');
  const [chats, setChats] = useState<Chat[]>([]);

  // Navigation handlers
  const openDetail = (listing: Listing) => {
    setSelectedListing(listing);
    setCurrentView('DETAIL');
    window.scrollTo(0, 0);
  };

  const openChat = (listing: Listing) => {
    setSelectedListing(listing);
    setCurrentView('CHAT');
  };

  const openCheckout = (listing: Listing) => {
    setSelectedListing(listing);
    setCurrentView('CHECKOUT');
  };

  const goBack = () => {
    if (currentView === 'DETAIL') setCurrentView('EXPLORE');
    else if (currentView === 'CHAT') {
      setCurrentView(selectedListing ? 'INBOX' : 'EXPLORE');
    }
    else if (currentView === 'CHECKOUT') setCurrentView('DETAIL');
    else if (currentView === 'SELL') setCurrentView('EXPLORE');
    else setCurrentView('EXPLORE');
  };

  const toggleSave = (id: string) => {
    setSavedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const updateChat = (listingId: string, lastMessage: string, unread: boolean = false) => {
    setChats(prev => {
      const existingIdx = prev.findIndex(c => c.listingId === listingId);
      const newChat: Chat = {
        listingId,
        lastMessage,
        timestamp: 'Just now',
        unread
      };

      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = newChat;
        return next;
      }
      return [newChat, ...prev];
    });
  };

  const filteredListings = useMemo(() => {
    let result = [...MOCK_LISTINGS];

    // Category filter
    if (filterType) {
      result = result.filter(item => item.type === filterType);
    }

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(item => 
        item.name.toLowerCase().includes(q) || 
        item.location.toLowerCase().includes(q)
      );
    }

    // Quick filters
    if (activeQuickFilter === 'under500') {
      result = result.filter(item => item.price < 500);
    } else if (activeQuickFilter === 'topRated') {
      result = result.filter(item => item.rating >= 4.8);
    } else if (activeQuickFilter === 'latest') {
      result = result.sort((a, b) => b.year - a.year);
    } else if (activeQuickFilter === 'nearby') {
      result = result.filter(item => item.location.includes('NY') || item.location.includes('NJ'));
    }

    return result;
  }, [searchQuery, filterType, activeQuickFilter]);

  const savedListings = useMemo(() => {
    return MOCK_LISTINGS.filter(item => savedIds.has(item.id));
  }, [savedIds]);

  return (
    <div className="max-w-[480px] mx-auto min-h-screen relative bg-white dark:bg-background-dark overflow-x-hidden shadow-2xl">
      {currentView === 'EXPLORE' && (
        <ExploreView 
          listings={filteredListings} 
          onOpenDetail={openDetail} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeType={filterType}
          setActiveType={setFilterType}
          activeQuickFilter={activeQuickFilter}
          setActiveQuickFilter={setActiveQuickFilter}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          onSell={() => setCurrentView('SELL')}
        />
      )}

      {currentView === 'SAVED' && (
        <SavedView 
          listings={savedListings} 
          onOpenDetail={openDetail} 
          onToggleSave={toggleSave}
          onGoExplore={() => setCurrentView('EXPLORE')}
        />
      )}

      {currentView === 'INBOX' && (
        <InboxView chats={chats} onOpenChat={openChat} />
      )}

      {currentView === 'PROFILE' && (
        <ProfileView 
          onNavigate={setCurrentView} 
          onOpenSettings={(title) => {
            setSettingsTitle(title);
            setSettingsBackView('PROFILE');
            setCurrentView('SETTINGS');
          }}
        />
      )}

      {currentView === 'PURCHASES' && (
        <PurchasesView 
          onBack={() => setCurrentView('PROFILE')} 
          onOpenDetail={openDetail}
        />
      )}

      {currentView === 'WALLET' && (
        <WalletView onBack={() => setCurrentView('PROFILE')} />
      )}

      {currentView === 'SETTINGS' && (
        <SettingsView 
          title={settingsTitle} 
          onBack={() => setCurrentView(settingsBackView)} 
        />
      )}

      {currentView === 'ACCOUNT_SETTINGS' && (
        <AccountSettingsView 
          onBack={() => setCurrentView('PROFILE')} 
          onOpenSettings={(title) => {
            setSettingsTitle(title);
            setSettingsBackView('ACCOUNT_SETTINGS');
            setCurrentView('SETTINGS');
          }}
        />
      )}

      {currentView === 'SELL' && (
        <SellView 
          onBack={goBack} 
          onSuccess={() => {
            alert('Listing posted successfully!');
            setCurrentView('EXPLORE');
          }} 
        />
      )}

      {currentView === 'DETAIL' && selectedListing && (
        <DetailView 
          listing={selectedListing} 
          onBack={goBack} 
          onChat={() => openChat(selectedListing)} 
          onBuy={() => openCheckout(selectedListing)}
          isSaved={savedIds.has(selectedListing.id)}
          onToggleSave={() => toggleSave(selectedListing.id)}
        />
      )}

      {currentView === 'CHAT' && selectedListing && (
        <ChatView 
          listing={selectedListing} 
          onBack={goBack} 
          onSendMessage={(text) => updateChat(selectedListing.id, text)}
        />
      )}

      {currentView === 'CHECKOUT' && selectedListing && (
        <CheckoutView 
          listing={selectedListing} 
          onBack={goBack} 
        />
      )}

      <BottomNav 
        activeView={currentView} 
        onViewChange={setCurrentView} 
      />
    </div>
  );
};

export default App;
