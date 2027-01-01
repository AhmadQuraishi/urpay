// @flow
export const SET_RATING_FN = 'set-rating-functions';
export function SetRatingFNList(functionsList) {
  return {type: SET_RATING_FN, payload: functionsList};
}
