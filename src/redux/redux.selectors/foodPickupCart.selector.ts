export const getFoodPickupCart = (state) => state.FoodPickupCart;

export const getFoodPickupCartQuantity = (state) =>
  state.FoodPickupCart?.itemsQuantity;

export const getFoodPickupIsCartLoading = (state) =>
  state.FoodPickupCart?.isCartLoading;

export const getFoodPickupCartGrandTotal = (state) =>
  state.FoodPickupCart?.grandTotal;

export const getFoodPickupCartSubtotal = (state) =>
  state.FoodPickupCart?.subtotal;

export const getFoodPickupCartDiscountAmount = (state) =>
  state.FoodPickupCart?.discountAmount;

export const getFoodPickupCartAppliedPromo = (state) =>
  state.FoodPickupCart?.appliedPromo;

export const getFoodPickupCartPromoTxt = (state) =>
  state.FoodPickupCart?.promoTxt;

export const getFoodPickupCartItems = (state) => state.FoodPickupCart?.items;
