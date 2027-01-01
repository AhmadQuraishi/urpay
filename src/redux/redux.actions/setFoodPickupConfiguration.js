export const SET_FOOD_PICKUP_CONFIGURATION = 'set-food-pickup-configuration';

type FoodPickupConfigurationInfo = {
  customer_arrive_minimum_distance: number,
  customer_arrive_valid_order_statuses: any,
  number_allowed_saved_cars: number,
  customer_maximum_locations: number,
};

export const SetFoodPickupConfiguration = (
  Cart: FoodPickupConfigurationInfo,
) => {
  return {type: SET_FOOD_PICKUP_CONFIGURATION, payload: Cart};
};
