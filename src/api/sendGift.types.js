//@flow

export type ValidateGiftReqType = {
  currency: string,
  value: number,
  giftMessage: string,
  giftTheme: string,
  giftType: string,
  sourceWalletNumber: string,
  targetMobileNumber: string,
  transactionRequestType: string,
};

export type ValidatWallettoContactReqType = {
  targetMobileNumber: string,
  transactionRequestType: string,
};

export type GetGiftRequestType = {
  limit: number,
  offset: number,
  onlyPending: boolean,
  requestUserRole: string,
  isAllRequestsCountRequired?: boolean,
  sortByDate?: boolean,
};

export type giftClaimRequestType = {
  requestId: string,
  action: string,
  transactionRequestType: string,
};

export type GetGiftResponseType = {
  amount: {
    currency: string,
    value: number,
  },
  claimDateAndTime: string,
  creationDateAndTime: string,
  expirationDateAndTime: string,
  giftMessage: string,
  giftTheme: string,
  giftType: string,
  lastUpdateDateAndTime: string,
  receiverLogo: string,
  receiverMobileNumber: string,
  receiverName: string,
  requestId: string,
  requesterLogo: string,
  requesterMobileNumber: string,
  requesterName: string,
  status: string,
};
