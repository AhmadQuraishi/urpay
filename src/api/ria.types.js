export type GetRiaPriceEstimateReqType = {
  receiveCountry: string;
  deliveryOption: string;
  receiveCurrency: string;
  sendAmount: number;
  receiveAmount: number;
  promoCode: string;
};
