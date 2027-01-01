import {
  MarketplaceProductType,
  SearchItem,
} from 'src/v2/features/marketplace/api/marketplace.types';

export enum MarketPlaceLandingScreenComponents {
  TopSection = 'TopSection',
  BannersSection = 'BannersSection',
  BottomSection = 'BottomSection',
}

export type MokafaaMessages = {
  mokafaaMessages: Array<{
    points: string;
    mokafaaPoint: string;
    amount: string;
    currency: string;
  }>;
};
export type ProductsItems = {
  products: SearchItem[];
  total_count: number;
};
export type GiftModeType = {
  isGiftMode: boolean;
  giftType: MarketplaceProductType;
};
