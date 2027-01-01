export const SET_FOOD_PICKUP_CART = 'set-food-pickup-cart';
export const SET_IS_LOADING_FOOD_PICKUP_CART = 'is-loading-food-pickup-cart';
export const CLEAR_FOOD_PICKUP_CART = 'clear-food-pickup-cart';
export const SET_FOOD_PICKUP_PROMO_TXT = 'set-food-pickup-promo-txt';
export const SET_FOOD_PICKUP_APPLIED_PROMO = 'set-food-pickup-applied-promo';

type FoodPickupCartInfo = {
  grandTotal: number,
  baseGrandTotal?: number,
  itemsQuantity: number,
  discountAmount: number,
  items: any,
  subtotal?: any,
};

export const SetFoodPickupCart = (Cart: FoodPickupCartInfo) => {
  return {type: SET_FOOD_PICKUP_CART, payload: Cart};
};
export const SetFoodPickupPromoTxt = (PromoTxt) => {
  return {type: SET_FOOD_PICKUP_PROMO_TXT, payload: PromoTxt};
};
export const SetFoodPickupAppliedPromo = (AppliedPromo) => {
  return {type: SET_FOOD_PICKUP_APPLIED_PROMO, payload: AppliedPromo};
};
export const SetIsLoadingFoodPickupCart = (isLoading: boolean) => {
  return {type: SET_IS_LOADING_FOOD_PICKUP_CART, payload: isLoading};
};
export const ClearFoodPickup = (Cart: FoodPickupCartInfo) => {
  return {type: CLEAR_FOOD_PICKUP_CART, payload: null};
};
