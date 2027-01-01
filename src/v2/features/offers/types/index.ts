export type OfferType = 'online' | 'physical' | 'instore' | 'ecom';

export interface Offer {
  id: string;
  merchantName: string;
  offerTitle?: string;
  description: string;
  shortDescription: string;
  backgroundUrl: string;
  logoUrl: string;
  website?: string;
  offerCategoryLabel?: string; // Translated label (e.g., "موضة" or "Fashion")
  offerCategoryValue?: string; // English key (e.g., "Fashion")
  offerType?: OfferType;
  bodyText: string;
  to: string; // ISO date string representing expiry date
  promoCode?: string;
  howToRedeem?: string;
  termsAndCondition?: string;
  location?: {
    lat: number;
    long: number;
  };
}

export interface OfferCategory {
  label: string;
  value: string;
  icon?: string;
  image_url?: string;
  iconColor?: string;
  count?: number; // Number of offers in this category
}

export interface FilterOptions {
  sortOption?: 'expiringsoon' | 'new' | 'nearest';
  filterOption?: 'online' | 'instore' | 'subscription' | 'percentageDiscount';
}

export interface OfferListParams {
  sortOption?: string;
  offertype?: string;
  offergroup?: string;
  offercategory?: string;
  city?: string;
  personaId?: string;
  location?: {
    latitude: string;
    longitude: string;
  };
  pageoffset?: number;
}

