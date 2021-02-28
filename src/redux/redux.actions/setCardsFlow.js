// @flow

export const SET_CARDS_FLOW = "set-cards-flow";
export const CLEAR_CARDS_FLOW = "clear-cards-flow";
export const SetCardsFlow = (vPan: string, oldPinCode: string, pinCode: string, newPinCode: string) => {
  return ({ type: SET_CARDS_FLOW, payload: { vPan, pinCode, oldPinCode, newPinCode } });
};
export const ClearCardsFlow = () => {
  return ({ type: CLEAR_CARDS_FLOW });
};

