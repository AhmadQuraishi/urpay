export const SET_VPAN_ACTION = "set-vpan-actions";
export const SET_OLDPIN_ACTION = "set-oldpin-actions";
export const SET_NEWPIN_ACTION = "set-newpin-actions";


export const SetVPanAction = (vPan) => {
  return ({ type: SET_VPAN_ACTION, payload: vPan });
};

export const SetOldPinAction = (oldPinCode) => {
  return ({ type: SET_OLDPIN_ACTION, payload: oldPinCode });
};
export const SetNewPinAction = (newPinCode) => {
  return ({ type: SET_NEWPIN_ACTION, payload: newPinCode });
};
