export const SET_OPTIMIZED_LIST_ACTION = 'set-optimized-contacts';

export const SetOptimizedAction = (contacts) => {
  return {type: SET_OPTIMIZED_LIST_ACTION, payload: contacts};
};
