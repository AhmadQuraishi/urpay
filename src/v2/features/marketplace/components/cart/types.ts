import type {BottomAction} from 'src/v2/features/marketplace/digital/components/ScreenContainer/types';
import type {
  DMPCartResponse,
  DMPCartTotalResponse,
  DigitalCartProduct,
  DigitalProductPlaceholder,
  GetProductListConfig,
  DigitalUnavailableProduct,
} from 'src/v2/features/marketplace/api/marketplace.types';

export enum MPCartSection {
  CartProducts = 'CartProducts',
  TotalBox = 'TotalBox',
  RemoveCartItemModal = 'RemoveCartItemModal',
  OftenBoughtTogether = 'OftenBoughtTogether',
  // TopProductsPromotionalSection = 'TopProductsPromotionalSection',
}

export const DMP_CART_SECTIONS = [
  MPCartSection.CartProducts,
  MPCartSection.RemoveCartItemModal,
  MPCartSection.OftenBoughtTogether,
];

export type DMPCartController = {
  addMoreItemsButton: BottomAction | void;
  cart: void | DMPCartResponse;
  cartTotal: void | DMPCartTotalResponse;
  goToLanding: () => void;
  onItemQuantityChanged: (itemId: number, newQty: number) => void;
  onItemQuantityLocallyChanged: (itemId: number, newQty: number) => void;
  onRefresh: () => Promise<void>;
  productList:
    | Array<DigitalCartProduct>
    | Array<DigitalProductPlaceholder>
    | Array<DigitalUnavailableProduct>;
  removeCartItem: () => Promise<void>;
  removeItemModalRef: {current: null};
  isUpdateCartLoading: boolean;
  showEmptyView: boolean;
  t: any;
  unavailableItems: {current: Array<any> | null};
  orderedTotalPrice?: number | null;
  onAddOrIncrementItemQuantityPress: (sku: string) => Promise<void>;
  bestSellerConfiguration: GetProductListConfig;
  youMayAlsoLikeConfiguration?: GetProductListConfig;
  onViewMoreBestSellers: () => void;
  onViewMoreYouMayAlsoLike: () => void;
  isVirtual: boolean;
  onConfirmLocationButton: BottomAction;
};
