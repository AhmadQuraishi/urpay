import {SET_CART_ID, SET_CART_TOTAL_ITEMS} from 'urpay/redux/redux.actions';

const initialState = {
  cartId: null,
  cartTotalItems: 0,
};

const DMPSplitCart = (state = initialState, action) => {
  switch (action.type) {
    case SET_CART_ID:
      return {
        ...state,
        cartId: action.payload,
      };
    case SET_CART_TOTAL_ITEMS:
      return {
        ...state,
        cartTotalItems: action.payload,
      };
    default:
      return state;
  }
};

export default DMPSplitCart;
