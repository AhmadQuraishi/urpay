import {
  CLEAR_CORRELATION_ID,
  SET_CORRELATION_ID,
} from '../redux.actions/MarketplaceCorrelationId';

const initialState = {
  correlationId: null,
};

export const CorrelationId = (state = initialState, action) => {
  switch (action.type) {
    case SET_CORRELATION_ID:
      return {
        ...state,
        correlationId: action.payload,
      };
    case CLEAR_CORRELATION_ID:
      return {
        ...state,
        correlationId: null,
      };
    default:
      return state;
  }
};
