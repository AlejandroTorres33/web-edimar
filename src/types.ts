export type ThemeMode = 'light' | 'dark';

export interface Product {
  id: string;
  name: string;
  category: 'fresh-blooms' | 'occasions' | 'monochromatic' | 'greenery' | 'weddings' | 'casual' | 'bouquet';
  image: string;
  stems: string[];
  isFeatured?: boolean;
  tag?: string;
}

export type ActiveTab = 'home' | 'flowers' | 'weddings' | 'about' | 'contact';

export interface WeddingInquiry {
  name: string;
  phone: string;
  eventDate: string;
  venueLocation: string;
  guestCount: number;
  floralServicesNeeded: string[];
  colorPalette: string;
  notes: string;
}

export interface EventInquiry {
  name: string;
  phone: string;
  eventDate: string;
  eventType: string;
  venueLocation: string;
  notes: string;
}


