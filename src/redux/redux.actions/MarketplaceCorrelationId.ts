export const SET_CORRELATION_ID = 'SET_CORRELATION_ID';
export const CLEAR_CORRELATION_ID = 'CLEAR_CORRELATION_ID';

export const setCorrelationId = (correlationId) => ({
  type: SET_CORRELATION_ID,
  payload: correlationId,
});

export const clearCorrelationId = () => ({
  type: CLEAR_CORRELATION_ID,
});
