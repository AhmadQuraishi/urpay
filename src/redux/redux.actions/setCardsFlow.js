// @flow

export const SET_CARDS_FLOW = "set-cards-flow";
export const CLEAR_CARDS_FLOW = "clear-cards-flow";
export const SetCardsFlow = (vPan: string, oldPinCode: string, newPinCode: string) => {
  return ({ type: SET_CARDS_FLOW, payload: { vPan, oldPinCode, newPinCode } });
};
export const ClearCardsFlow = () => {
  return ({ type: CLEAR_CARDS_FLOW });
};

