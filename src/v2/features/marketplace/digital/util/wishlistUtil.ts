import {RootReducer} from 'src/../App';
import api from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  addDmpWishlistItem,
  removeDmpWishlistItem,
  resetDmpWishlist,
  setDmpWishlist,
} from 'urpay/redux/redux.actions/dmpWishlist';
import {
  MarketplaceProduct,
  RAW_MarketplaceProduct,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {productToWishlistItem} from 'src/v2/features/marketplace/digital/util';

export const getWishlistItems = async (
  {
    currentPage,
    pageSize,
  }: {
    currentPage?: number;
    pageSize?: number;
  } = {currentPage: 1, pageSize: 50},
  invalidateCache = false,
  productType
) => {
  const wishlist = await api.API_Calls.Store.getDMPSplitWishlist(
    {
      currentPage: currentPage ?? 1,
      pageSize: pageSize ?? 50,
    },
    invalidateCache,
    productType
  ).catch((e) => e);

  if (checkAndDispatchError(wishlist)) {
    return {
      total_count: null,
      hasNext: null,
    };
  }
  if (Array.isArray(wishlist?.items)) {
    RootReducer.dispatch(setDmpWishlist(wishlist.items));
  }
  return {
    total_count:
      wishlist?.total_count ??
      Object.keys(RootReducer.getState().DMPWishlist?.wishlistItems)?.length,
    hasNext:
      wishlist?.total_count >
      Object.keys(RootReducer.getState().DMPWishlist?.wishlistItems)?.length,
    wishlist: wishlist?.items ?? [],
  };
};

export const toggleWishlistItem = async (
  item: MarketplaceProduct | RAW_MarketplaceProduct
) => {
  const {sku} = item ?? {};
  if (!sku) {
    return;
  }
  const wishlistItems = RootReducer.getState().DMPWishlist.wishlistItems;
  const wishlistItemBySku = wishlistItems?.[sku];
  if (wishlistItemBySku?.item_id) {
    //remove it
    await api.API_Calls.Store.deleteDMPSplitWishlist({
      itemId: wishlistItemBySku?.item_id,
    });
    RootReducer.dispatch(removeDmpWishlistItem(sku));
  } else {
    const addToWishlistResponse = await api.API_Calls.Store.addDMPSplitWishlist(
      {
        sku,
      }
    );
    if (checkAndDispatchError(addToWishlistResponse)) {
      return;
    }

    const wishlistItem = productToWishlistItem(
      addToWishlistResponse.body.item_id,
      item
    );

    RootReducer.dispatch(addDmpWishlistItem(wishlistItem));
  }
};

export const resetWishlistItems = async () => {
  RootReducer.dispatch(resetDmpWishlist());
};

const checkAndDispatchError = ({
  withError,
  errorCode,
}: {
  withError?: boolean;
  errorCode?: any;
}) => {
  if (withError === true) {
    RootReducer.dispatch(SetToast(api.getErrorMessage(errorCode), 'danger'));
    return true;
  }
  return false;
};
