// @flow
import type {APIResponseType, WalletTypes} from "../util/types";
import type {LoginResType} from "./authentication.types";

export interface PaymentsInterface {
    initiateCardTopUp(req: InitiateCardTopUpReqType): Promise<{ body: InitiateCardTopUpResType } & APIResponseType>,

    validateCardTopUp(req: ValidateCardTopUpReqType): Promise<{ body: ValidateCardTopUpResType } & APIResponseType>,

    confirmCardTopUp(req: ConfirmCardTopUpReqType): Promise<{ body: ConfirmCardTopUpResType } & APIResponseType>,
}


export type InitiateCardTopUpReqType = {
    walletNum: string,
    amt: number,
    currency: string,
    cardNetwork: 'MADA' | 'VISA' | 'MASTER' | 'ApplyPay',
    cardNum: string,
    cardHolderName: string,
    cvv2: string,
    expiryDate: string,
    displayNumber: string,
    type: 'Debit' | 'Credit'
}

export type InitiateCardTopUpResType = {
    txnRefNum: string,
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
    walletNum: string,
    txnRefNum: string,
}

export type ConfirmCardTopUpResType = {
    status: string,
}
