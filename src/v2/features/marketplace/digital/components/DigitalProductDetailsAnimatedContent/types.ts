import type {
  MarketplaceProduct,
  DigitalStoreFront,
  DigitalStoreFrontProduct,
  MarketplaceProductFullDetails,
} from 'src/v2/features/marketplace/api/marketplace.types';
import type {Offer} from 'src/v2/features/marketplace/screens/productDetails/types';
import type {ZainVoiceType} from 'src/v2/features/marketplace/screens/productDetails/types';

export type DigitalProductDetailsAnimatedContentProps = {
  storeFrontProducts: (DigitalStoreFrontProduct | null)[] | void | null;
  focusedProductIndex: number;
  onProductFocusedChanged: (productSku: string) => void;
  productDetails: void | MarketplaceProduct | null;
  selectedStoreFrontCode: string;
  onSelectStoreFrontCode: (code: string) => void;
  storeFronts: DigitalStoreFront[] | void;
  addQuantity?: (valueToAdd: number) => void;
  quantity?: number;
  productDetailsMapping: Record<string, MarketplaceProductFullDetails> | void;
  onSharePressed: () => void;
  offerDetails: Offer;
  zainVoice: ZainVoiceType;
};
