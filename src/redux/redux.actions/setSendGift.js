export const SET_SEND_GIFT = 'set-send-gift';
export const SET_SEND_STORE_GIFT = 'set-send-store-gift';

export const SetSendGiftAction = (giftData) => {
  return {type: SET_SEND_GIFT, payload: giftData};
};


export const SetSendStoreGiftAction = (storeGiftData) => {
  return {type: SET_SEND_STORE_GIFT, payload: storeGiftData};
};
