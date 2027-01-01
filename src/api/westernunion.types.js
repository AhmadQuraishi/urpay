export type GetWesternUnionEstimateReqType = {
    receiveCountry: string;
    deliveryOption: string;
    receiveCurrency: string;
    sendAmount: number;
    receiveAmount: number;
    promoCode: string;
    beneficiaryId: string;
    sourceWalletNumber: string;
    transactionRequestType: string;
};


export type WUCancelReqType = {
    transactionId: string,
    reason?: string,
    externalTransactionReferenceId?: string
};
