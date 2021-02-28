import { SET_CARDS_FLOW, CLEAR_CARDS_FLOW } from "../redux.actions/setCardsFlow";

export type CardsFlowType = {
  vPan?: string,
  oldPinCode?: string,
  pinCode?: string,
  newPinCode?: string,
}

const CardsFlow: CardsFlowType = (state = null, action) => {
  if (action.type === SET_CARDS_FLOW) {
    return action.payload;
  } else if (action.type === CLEAR_CARDS_FLOW) {
    return null;
  }
  return state;
};

export default CardsFlow;
