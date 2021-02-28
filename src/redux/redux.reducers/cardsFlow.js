import { SET_OLDPIN_ACTION } from "../redux.actions/setCardsFlow";
import { SET_NEWPIN_ACTION } from "../redux.actions/setCardsFlow";
import { SET_VPAN_ACTION } from "../redux.actions/setCardsFlow";


const CardsFlow = (state = null, action) => {
  if (action.type === SET_VPAN_ACTION) {
    return { ...state || {}, vPan: action.payload };
  } else if (action.type === SET_OLDPIN_ACTION) {
    return { ...state || {}, oldPinCode: action.payload };
  } else if (action.type === SET_NEWPIN_ACTION) {
    return { ...state || {}, newPinCode: action.payload };
  } else
    return state;
};
export default CardsFlow;


