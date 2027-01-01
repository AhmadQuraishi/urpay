export const SET_MARKET_PLACE_CART = 'set-market-place-cart';
export const SET_IS_LOADING_MARKET_PLACE_CART = 'is-loading-market-place-cart';
export const CLEAR_MARKET_PLACE_CART = 'clear-market-place-cart';

type MarketPlaceCartInfo = {
  grandTotal: number,
  baseGrandTotal: number,
  itemsQuantity: number,
  items: any,
};

export const SetMarketPlaceCart = (Cart: MarketPlaceCartInfo) => {
  return {type: SET_MARKET_PLACE_CART, payload: Cart};
};
export const SetIsLoadingMarketPlaceCart = (isLoading: boolean) => {
  return {type: SET_IS_LOADING_MARKET_PLACE_CART, payload: isLoading};
};
export const ClearMarketPlace = (Cart: MarketPlaceCartInfo) => {
  return {type: CLEAR_MARKET_PLACE_CART, payload: null};
};
