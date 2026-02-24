
export type View = 'EXPLORE' | 'DETAIL' | 'CHAT' | 'CHECKOUT' | 'SAVED' | 'PROFILE' | 'INBOX' | 'SELL' | 'PURCHASES' | 'SETTINGS' | 'WALLET' | 'ACCOUNT_SETTINGS';

export interface Listing {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  location: string;
  year: number;
  condition: string;
  type: 'scooter' | 'ebike' | 'moped' | 'part' | 'gear';
  image: string;
  rating: number;
  miles: number;
  range: string;
  maxSpeed: string;
  age: string;
  description: string;
  seller: Seller;
  badge?: 'Excellent' | 'Hot Deal' | 'Top Rated' | 'Deal';
}

export interface Seller {
  name: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  verified: boolean;
}

export interface Message {
  id: string;
  sender: 'user' | 'seller';
  text: string;
  timestamp: string;
  image?: string;
  read?: boolean;
}

export interface Chat {
  listingId: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
}
