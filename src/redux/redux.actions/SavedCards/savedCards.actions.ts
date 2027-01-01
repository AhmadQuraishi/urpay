import {savedCards} from 'urpay/redux/types';
import {SET_SAVED_CARDS} from '../MainActions';

export const SetSavedCards = (payload: savedCards) => {
  return {type: SET_SAVED_CARDS, payload};
};
