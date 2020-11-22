// @flow

export interface TransfersInterface {

}

export type WalletToWalletValidationReqType = {
    amt: number,
    currency: string,
    consumerId: string,
    paymentType: string,
    sourceWalletNum: string,
    targetWalletNum: string,
}

export type WalletToWalletValidationResType = Array<{
    category: string,
    feeAmt: { value: number, currency: string },
    percentage?: number,
    paymentType: string,
    vatAmt: { value: number, currency: string }
}>


export type WalletToWalletExecutionReqType = {
    amt: number,
    currency: string,
    paymentDescription: string,
    paymentPurposeCode: string,
    paymentType: string,
    sourceWalletNum: string,
    targetWalletNum: string,
}

export type WalletToWalletExecutionResType = {
    newBalance: { value: number, currency: string },
    transactionId: string,
}
