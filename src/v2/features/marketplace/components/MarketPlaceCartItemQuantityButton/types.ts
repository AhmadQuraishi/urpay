
import type {DMPLandscapeProductType} from 'src/v2/features/marketplace/api/marketplace.types';

export type MarketPlaceCartItemQuantityButtonProps = {
  product: DMPLandscapeProductType;
  onItemQuantityChanged?: (itemNumber: number, newQty: number) => void;
  isUpdating?: boolean;
};
