import type {
  MarketplaceProductFullDetails,
  DigitalStoreFrontProduct,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {
  MixedPriceType,
  Offer,
} from 'src/v2/features/marketplace/screens/productDetails/types';
import {ZainVoiceType} from 'src/v2/features/marketplace/screens/productDetails/types';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';
import {DigitalProductDetailsParams} from 'src/v2/features/marketplace/components/productDetails/types';

import type {AmountItem} from 'src/v2/features/marketplace/digital/components/AmountChip/types';

export type UseProductDetailsController = {
  addQuantity: (valueToAdd: number) => void;
  focusedProductIndex: number;
  onProductFocusedChanged: (productSku: string) => void;
  selectedStoreFrontCode?: string;
  setSelectedStoreFrontCode: (string) => void;
  storeFrontProducts: DigitalStoreFrontProduct[] | null;
  storeFronts: Array<IChoiceChipProps<string>>;
  productImageUrl: string;
  amounts: Array<AmountItem>;
  isItemOutOfStock: boolean;
};

export type DigitalProductDetailsProps = DigitalProductDetailsParams & {
  updateQuantity: (qty: number) => void;
  updateCurrentProductDetails: (
    productSku: string
  ) => Promise<MarketplaceProductFullDetails | null>;
  productDetails: MarketplaceProductFullDetails | void;
  productDetailsMapping: Record<string, MarketplaceProductFullDetails> | void;
  quantity: number;
  offerDetails: Offer;
  setScreenTitle: (title: string) => void;
  onSharePressed: () => void;
  getProductDetails: (
    productSku: string
  ) => Promise<MarketplaceProductFullDetails | null>;
  setZainVoice: (zainVoice: ZainVoiceType) => void;
  zainVoice: ZainVoiceType;
  setPrice: (price: MixedPriceType) => void;
};
export type AmountsPayload = {
  productSku: string;
};
