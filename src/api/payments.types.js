// @flow
import type {APIResponseType, WalletTypes} from '../util/types';
import type {LoginResType} from './authentication.types';

export interface PaymentsInterface {
    initiateCardTopUp(req: InitiateCardTopUpReqType): Promise<{ body: InitiateCardTopUpResType } & APIResponseType>,

    validateCardTopUp(req: ValidateCardTopUpReqType): Promise<{ body: ValidateCardTopUpResType } & APIResponseType>,

    confirmCardTopUp(req: ConfirmCardTopUpReqType): Promise<{ body: ConfirmCardTopUpResType } & APIResponseType>,

    executeApplePay(req: ExecuteApplePayReqType): Promise<{ body: ExecuteApplePayResType } & APIResponseType>,
}


export type InitiateCardTopUpReqType = {
    walletNum: string,
    txnRequestType: string,
    amt: number,
    currency: string,
    cardNetwork: string,
    cardNum: string,
    cardHolderName: string,
    cvv2: string,
    expiryDate: string,
    displayNumber: string,
    type: string
}


export type InitiateCardTopUpResType = {
    txnRefNum: string,
    paymentRefNum: string,
    require3DSecurity: boolean,
    callBack3DSecurityURL?: string,
    status?: string,
}


export type ValidateCardTopUpReqType = {
    walletNum: string,
    amt: number,
    currency: string,
    cardNetwork: 'MADA' | 'VISA' | 'MASTER' | 'ApplyPay',
}
export type ValidateCardTopUpResType = {
    txnId: string,
    principleAmount: { amt: number, currency: string },
    feeAmount: { amt: number, currency: string },
    vatAmount: { amt: number, currency: string },
    bankFeeAmount: { amt: number, currency: string },
    bankVATAmount: { amt: number, currency: string },
}

export type ConfirmCardTopUpReqType = {
    amt: number | string,
    currency: string,
    walletNum: string,
    txnRefNum: string,
    paymentRefNum: string,
}

export type ConfirmCardTopUpResType = {
    status: string,
}


export type ExecuteApplePayReqType = {
    walletNum: string,
    amt: number,
    currency: string,
    applePayToken: string,
    paymentData:string,
    displayNumber: string,
    transactionRequestType:string,
    cardSuffix:string,
    cardNetwork:string,
    cardType: string
}

export type ExecuteApplePayResType = {
    status: string,
    txnRefNum: string,
}
