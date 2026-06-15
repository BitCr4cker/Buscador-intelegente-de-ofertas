// Shared types for Buscador Inteligente de Ofertas

export interface PriceHistoryPoint {
  date: string;
  price: number;
}

export interface StorePrice {
  storeName: string;
  price: number;
  url: string;
  shippingTimeDays: number;
  shippingCost: number;
  rating: number; // Store trust score 1-5
  stock: boolean;
}

export interface ProductOffer {
  id: string;
  title: string;
  category: string;
  description: string;
  subCategory?: string; // e.g. "tech", "furniture", "appliances", "fashion", "books", "tools", "travel", "software"
  imageUrl: string;
  rating: number;
  reviewCount: number;
  originalPrice: number;
  currentPrice: number;
  discountPercentage: number;
  stores: StorePrice[];
  priceHistory: PriceHistoryPoint[];
  tags: string[];
}

export interface GameOffer extends ProductOffer {
  platforms: ("PC" | "Steam" | "Epic Games" | "Xbox" | "PlayStation" | "Nintendo")[];
  developer?: string;
  releaseYear?: number;
}

export interface CourseOffer extends ProductOffer {
  platform: string; // Udemy, Coursera, Domestika, etc.
  isFree: boolean;
  hasCertificate: boolean;
  durationHours: number;
  language: string; // "Español", "English", "Français", "Arabic"
}

export interface Coupon {
  id: string;
  code: string;
  storeName: string;
  description: string;
  discountValue: string; // e.g. "20%", "15€"
  successRate: number; // 0-100%
  expiryDate: string;
  verified: boolean;
  isFakeCheckLogs?: string; // AI comment on whether it is fraudulent
  clicks: number;
  category: string;
}

export interface PriceAlert {
  id: string;
  userEmail: string;
  targetType: "product" | "game" | "course" | "category";
  targetId: string;
  targetTitle: string;
  targetImage?: string;
  thresholdPrice: number;
  isActive: boolean;
  createdAt: string;
  triggeredAt?: string;
}

export interface SearchLog {
  query: string;
  timestamp: string;
  categorySelected?: string;
}

export interface UserStats {
  totalAlerts: number;
  totalFavorites: number;
  savedMoneyEuro: number;
  level: string;
}

export interface UserProfile {
  name: string;
  email: string;
  interests: string[];
  role: "user" | "admin";
  favorites: string[]; // List of product IDs
  searchHistory: SearchLog[];
  stats: UserStats;
}

export interface AppStatistics {
  activeUsers: number;
  totalSearchCalls: number;
  totalClicksOnOffers: number;
  totalCouponsClaimed: number;
  salesGeneratedEuro: number;
}
