import {SET_TAKAFUL_VEHICLE_IMAGES} from '../redux.actions';

const TakafulVehicleImages = (state = null, action) => {
  if (action.type === SET_TAKAFUL_VEHICLE_IMAGES) {
    return [...action.payload];
  }
  return state;
};

export default TakafulVehicleImages;
