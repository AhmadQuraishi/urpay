import {
  SET_HAS_UNOPENED_DMP_GIFTS,
  SET_DMP_GIFT_MODE,
  CLEAR_DMP_GIFT_MODE,
} from 'src/redux/redux.actions';
import {MarketplaceProductType} from 'src/features/marketplace/api/marketplace.types';

const initialState = {
  hasUnopenedDMPGifts: false,
  giftMode: {
    isGiftMode: false,
    giftType: MarketplaceProductType.Virtual,
  },
};

export default function dmpGiftsReducer(state = initialState, action) {
  switch (action.type) {
    case SET_HAS_UNOPENED_DMP_GIFTS:
      return {...state, hasUnopenedDMPGifts: action.payload};
    case SET_DMP_GIFT_MODE:
      return {
        ...state,
        giftMode: {
          ...state.giftMode,
          ...action.payload,
        },
      };
    case CLEAR_DMP_GIFT_MODE:
      return {
        ...state,
        giftMode: action.payload,
      };
    default:
      return state;
  }
}
