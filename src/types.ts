export type RatingIconType = 'heart' | 'star' | 'coffee' | 'cake';

export type CategoryType = 
  | 'Cafe & Coffee' 
  | 'Dessert & Bakery' 
  | 'Brunch & Dining' 
  | 'Street Food' 
  | 'Romantic Dinner' 
  | 'Cozy Chill';

export type ThemeType = 'rose' | 'matcha' | 'lilac' | 'latte';

export interface MenuItem {
  id: string;
  name: string;
  price?: string;
  isEcaFavorite?: boolean;
  notes?: string;
}

export interface CafeEntry {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD
  location: string;
  category: CategoryType;
  rating: number; // 1 to 5
  ratingIcon: RatingIconType;
  menuItems: MenuItem[];
  memoryNote: string;
  ecaReaction?: string;
  photos: string[]; // Base64 or URL
  isFavorite: boolean;
  spendEstimate?: string;
  atmosphere?: string;
  coordinates?: { lat: number; lng: number };
  createdAt: number;
}

export interface WishlistItem {
  id: string;
  name: string;
  location: string;
  reason: string;
  targetDate?: string;
  isVisited: boolean;
  coordinates?: { lat: number; lng: number };
}

export interface AppStats {
  totalPlaces: number;
  totalMemories: number;
  averageRating: number;
  favoritePlacesCount: number;
  daysSinceFirstDate: number;
}
