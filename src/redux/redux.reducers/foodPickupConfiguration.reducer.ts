import {SET_FOOD_PICKUP_CONFIGURATION} from 'urpay/redux/redux.actions';
import type {FoodPickupConfigurationType as Configuration} from 'urpay/redux/types';

function FoodPickupConfiguration(state: Configuration = {}, {type, payload}) {
  switch (type) {
    case SET_FOOD_PICKUP_CONFIGURATION:
      return {...state, ...payload};

    default:
      return state;
  }
}

export default FoodPickupConfiguration;
