// @flow

import type {LayoutEvent} from 'react-native/Libraries/Types/CoreEventTypes';
import type {
  DigitalStoreFrontProduct,
  MarketplaceProductFullDetails,
} from 'src/v2/features/marketplace/api/marketplace.types';
export type DigitalStoreFrontProductCarouselProps = {
  products: (DigitalStoreFrontProduct | null)[] | void | null,
  selectedIndex?: ?number,
  onProductFocusedChanged?: (productSku: string) => void,
  onLayout?: (event: LayoutEvent) => void,
  productDetailsMapping?: Record<string, MarketplaceProductFullDetails> | void,
};
