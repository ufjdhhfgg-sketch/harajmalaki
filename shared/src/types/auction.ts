export interface Auction {
  id: number;
  title: string;
  description: string;
  currentBid: number;
  startPrice: number;
  originalPrice: number;
  timeLeft: string;
  endTime: string;
  category: string;
  condition: string;
  location: string;
  bids: number;
  viewers: number;
  participants: number;
  watchers: number;
  media: {
    type: "video" | "images" | "both";
    url?: string;
    thumbnail?: string;
    images: string[];
  };
  featured: boolean;
  premium: boolean;
  active: boolean;
  seller: string;
  highestBidder?: string;
  lowestBidder?: string;
  likes: number;
  brand?: string;
  riskScore?: number;
  predictedPrice?: number;
  aiEnabled: boolean;
  searchFilters: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  count: number;
}

export interface Condition {
  id: string;
  name: string;
}

export interface Governorate {
  id: string;
  name: string;
}

export interface MaterialType {
  id: string;
  name: string;
}

export interface AISettings {
  enabled: boolean;
  pricePrediction: boolean;
  fraudDetection: boolean;
  smartSorting: boolean;
  recommendations: boolean;
}