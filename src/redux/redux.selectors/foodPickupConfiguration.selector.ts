export const getFoodPickupArriveMinimumDistance = (state) =>
  state.FoodPickupConfiguration.customer_arrive_minimum_distance;

export const getFoodPickupMaximumLocations = (state) =>
  state.FoodPickupConfiguration.customer_maximum_locations;

export const getFoodPickupArriveValidOrderStatuses = (state) =>
  state.FoodPickupConfiguration.customer_arrive_valid_order_statuses;
