import {DMPWishlistItem} from 'src/features/marketplace/api/marketplace.types';
import {
  SET_DMP_WISHLIST,
  REMOVE_DMP_WISHLIST_ITEM,
  ADD_DMP_WISHLIST_ITEM,
  RESET_DMP_WISHLIST,
} from 'urpay/redux/redux.actions';

export const resetDmpWishlist = () => {
  return {
    type: RESET_DMP_WISHLIST,
  };
};

export const setDmpWishlist = (payload: DMPWishlistItem[]) => {
  return {
    type: SET_DMP_WISHLIST,
    payload,
  };
};

export const removeDmpWishlistItem = (payload: string) => {
  return {
    type: REMOVE_DMP_WISHLIST_ITEM,
    payload,
  };
};

export const addDmpWishlistItem = (payload: DMPWishlistItem) => {
  return {
    type: ADD_DMP_WISHLIST_ITEM,
    payload,
  };
};
