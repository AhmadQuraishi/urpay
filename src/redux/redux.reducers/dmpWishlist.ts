import {
  DMPWishlistItem,
  DMPWishlistItemWithSortNumber,
} from 'src/features/marketplace/api/marketplace.types';
import {
  SET_DMP_WISHLIST,
  REMOVE_DMP_WISHLIST_ITEM,
  ADD_DMP_WISHLIST_ITEM,
  RESET_DMP_WISHLIST,
} from 'urpay/redux/redux.actions';

interface DMPWishlistState {
  wishlistItems: Record<string, DMPWishlistItemWithSortNumber>;
}

const initialState: DMPWishlistState = {
  wishlistItems: {},
};

const dmpWishlist = (state = initialState, action) => {
  const {payload, type} = action ?? {};
  switch (type) {
    case RESET_DMP_WISHLIST:
      return {
        ...state,
        wishlistItems: {},
      };
    case SET_DMP_WISHLIST:
      if (Array.isArray(payload)) {
        const prevCount = Object.keys(state.wishlistItems).length ?? 0;

        const payloadSet: DMPWishlistItem[] =
          (payload as DMPWishlistItem[]).filter(
            (item) => !state.wishlistItems?.hasOwnProperty?.(item.sku)
          ) ?? [];

        const wishlistItemsRecord = payloadSet.reduce(
          (obj: Record<string, DMPWishlistItemWithSortNumber>, item, index) => {
            const {sku} = item ?? {};
            if (sku) {
              obj[sku] = {...item, sort_number: prevCount + index + 1};
            }
            return obj;
          },
          {}
        );

        return {
          ...state,
          wishlistItems: {
            ...(state?.wishlistItems ?? {}),
            ...wishlistItemsRecord,
          },
        };
      }
      return state;
    case REMOVE_DMP_WISHLIST_ITEM:
      const {[payload]: removedItem, ...remainingItems} =
        state.wishlistItems ?? {};
      return {
        ...state,
        wishlistItems: remainingItems,
      };
    case ADD_DMP_WISHLIST_ITEM:
      const prevCount = Object.keys(state.wishlistItems).length ?? 0;

      const itemToAdd = {
        ...payload,
        sort_number:
          state.wishlistItems?.[payload?.sku]?.sort_number ?? prevCount + 1,
      };
      return {
        ...state,
        wishlistItems: {
          ...state.wishlistItems,
          [payload?.sku]: itemToAdd,
        },
      };
    default:
      return state;
  }
};

export default dmpWishlist;
