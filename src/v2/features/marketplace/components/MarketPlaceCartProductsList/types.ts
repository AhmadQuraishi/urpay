
import type {
  DigitalCartProduct,
  DigitalProductPlaceholder,
  DigitalUnavailableProduct,
} from 'src/v2/features/marketplace/api/marketplace.types';

export type MarketPlaceCartProductsListProps = {
  data:
    | DigitalCartProduct[]
    | DigitalProductPlaceholder[]
    | DigitalUnavailableProduct[],
  onItemQuantityChanged?: (itemId: number, newQty: number) => void,
  updatingItemId?: number | null,
};
