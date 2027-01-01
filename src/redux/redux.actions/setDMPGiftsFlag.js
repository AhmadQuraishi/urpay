export const SET_HAS_UNOPENED_DMP_GIFTS = 'SET_HAS_UNOPENED_DMP_GIFTS';
export const SET_DMP_GIFT_MODE = 'SET_DMP_GIFT_MODE';
export const CLEAR_DMP_GIFT_MODE = 'CLEAR_DMP_GIFT_MODE';

export const SetHasUnopenedDMPGifts = (hasUnopenedDMPGifts) => ({
  type: SET_HAS_UNOPENED_DMP_GIFTS,
  payload: hasUnopenedDMPGifts,
});

export const SetDMPGiftMode = (giftMode) => ({
  type: SET_DMP_GIFT_MODE,
  payload: giftMode,
});

export const ClearDMPGiftMode = () => ({
  type: CLEAR_DMP_GIFT_MODE,
  payload: undefined,
});
