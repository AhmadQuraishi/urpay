import type {
  MarketplaceProductFullDetails,
  ProductSourceType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import type {HeaderAction} from 'src/v2/features/marketplace/digital/components/ScreenContainer/types';
import {GiftModeType} from 'src/v2/features/marketplace/screens/landingPage/types';
export type DigitalProductDetailsParams = {
  sku: string;
  productSourceType?: ProductSourceType;
  childSku?: string;
  isBottomSheet?: boolean;
  onCloseBottomSheet?: () => void;
  onGiftAddToCartPressed?: () => void;
};

export type UseProductDetailsController = {
  addQuantity: (valueToAdd: number) => void;
  endActions: Array<HeaderAction>;
  onAddToCartPressed: () => Promise<void>;
  addToCartLoading: boolean;
  productDetails: MarketplaceProductFullDetails | void;
  quantity: number;
  screenTitle: string | null;
  t: any;
  notifyMeStatus: Record<string, boolean>;
  isFocusedProductInStock: boolean;
  onNotifyMePressed: () => Promise<void>;
  notifyMeLoading: boolean;
  updateCurrentProductDetails: (
    productSku: string
  ) => Promise<MarketplaceProductFullDetails | null>;
  productSourceType: ProductSourceType | null | void;
  productDetailsMapping: ProductDetailsMapping;
  onBuyNowClick: () => Promise<void>;
  onSelectAndProceedZainVoice: () => Promise<void>;
  lottieRef: any;
  specialPrice: number | null | void;
  // price: number | null | void,
  setScreenTitle: (title: string) => void;
  onSharePressed: () => void;
  getProductDetails: (
    productSku: string
  ) => Promise<MarketplaceProductFullDetails | null>;
  setZainVoice: (zainVoice: ZainVoiceType) => void;
  zainVoice: ZainVoiceType;
  zainProducts: any;
  zainCatalog: any;
  zainVoicePrice: any;
  offerDetails: any;
  giftMode?: GiftModeType;
  categoryName: string | null;
  setPrice: (price: MixedPriceType) => void;
  price: MixedPriceType;
};
export type MixedPriceType = {
  digital?: DigitalPriceType;
  physical?: PriceType;
};
export type DigitalPriceType = PriceType & {
  isZainVoice?: boolean;
  zainCatalog?: [];
  zainProducts?: [];
};
type PriceType = {
  price: number;
  originalPrice?: number;
  specialPrice?: number;
  isSpecialPrice?: boolean;
  isItemOutOfStock?: boolean;
};
export type ZainVoiceType = {
  isZainVoice: boolean;
  isZainTopUpTab: boolean;
  offerDetails?: Offer;
  giftMode?: GiftModeType;
};
export type ProductDetailsMapping = Record<
  string,
  MarketplaceProductFullDetails
>;

export type Offer = {
  images: [];
  title: string;
  description: string;
  isOffer: boolean;
};
