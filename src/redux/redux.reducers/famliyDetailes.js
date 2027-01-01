import {SET_FAMILY_DETAILS} from 'urpay/redux/redux.actions';

function FamilyDetails(state = {}, action) {
  if (action.type === SET_FAMILY_DETAILS) {
    return {...state, ...action.payload};
  }
  return state;
}

export default FamilyDetails;
