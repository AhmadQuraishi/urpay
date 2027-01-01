
import type {
  DigitalProductPlaceholder,
  DMPWishlistItem,
} from 'src/v2/features/marketplace/api/marketplace.types';

export type UseWishlistController = {
  cartButton: {
    badge: any | void;
    fill: any;
    icon: string;
    iconBgColor: any;
    onPress: () => any;
  };
  getWishListData: (invalidateCache: boolean) => void;
  goToProductDetails: (
    item: DMPWishlistItem | DigitalProductPlaceholder | null
  ) => void;
  removeFromWishlist: (
    item: DMPWishlistItem | DigitalProductPlaceholder | null
  ) => Promise<void>;
  t: any;
  totalCount: number | null;
  wishListData: Array<DMPWishlistItem> | Array<DigitalProductPlaceholder>;
  addToCart: (sku: string) => Promise<void>;
  isAddingToCart: boolean;
  onRefresh: () => Promise<void>;
};
