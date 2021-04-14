// @flow
import type {APIResponseType, WalletTypes} from '../util/types';
import type {LoginResType} from './authentication.types';

export interface PaymentsInterface {
    initiateCardTopUp(req: InitiateCardTopUpReqType): Promise<{ body: InitiateCardTopUpResType } & APIResponseType>,

    validateCardTopUp(req: ValidateCardTopUpReqType): Promise<{ body: ValidateCardTopUpResType } & APIResponseType>,

    confirmCardTopUp(req: ConfirmCardTopUpReqType): Promise<{ body: ConfirmCardTopUpResType } & APIResponseType>,

    executeApplePay(req: ExecuteApplePayReqType): Promise<{ body: ExecuteApplePayResType } & APIResponseType>,

    loyaltyPointTopupValidate(req: LoyaltyPointTopupValidateReqType): Promise<{ body: LoyaltyPointTopupValidateResType } & APIResponseType>,

    loyaltyPointTopupInitiat(req: LoyaltyPointTopupInitiateReqType): Promise<{ body: LoyaltyPointTopupInitiateResType } & APIResponseType>,

    loyaltyPointTopupConfirm(req: LoyaltyPointTopupConfirmReqType): Promise<{ body: LoyaltyPointTopupConfirmResType } & APIResponseType>,


    getConsumerSavedCard(req: GetConsumerSavedCardReqType): Promise<{ body: GetConsumerSavedCardResType } & APIResponseType>

    createSavedCard(req: CreateSavedCardReqType): Promise<{ body: CreateSavedCardResType } & APIResponseType>

    deleteSavedCard(req: DeleteSavedCardReqType): Promise<{ body: DeleteSavedCardReqType } & APIResponseType>

    updateSavedCard(req: UpdateSavedCardReqType): Promise<{ body: UpdateSavedCardResType } & APIResponseType>
}


export type InitiateCardTopUpReqType = {
    walletNum: string,
    consumerId: string,
    txnRequestType: string,
    amt: number,
    currency: string,
    cardNetwork: string,
    cardNum: string,
    cardHolderName: string,
    cvv2: string,
    expiryDate: string,
    displayNumber: string,
    type: string,
    savedCardInfo?: {
        cardId: string,
        cvv2: string
    },
    saveCardFlag?: string
}


export type InitiateCardTopUpResType = {
    txnRefNum: string,
    paymentRefNum: string,
    require3DSecurity: boolean,
    callBack3DSecurityURL?: string,
    status?: string,
    amt: number,
    currency: string
}


export type ValidateCardTopUpReqType = {
    walletNum: string,
    amt: number,
    currency: string,
    transactionRequestType: string,
}
export type ValidateCardTopUpResType = {
    feeCategory: string,
    feeAmt: { value: number, currency: string },
    percentage?: number,
    paymentType: string,
    vatAmt: { value: number, currency: string }
}[]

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
    paymentData: string,
    displayNumber: string,
    transactionRequestType: string,
    cardSuffix: string,
    cardNetwork: string,
    cardType: string
}

export type ExecuteApplePayResType = {
    status: string,
    txnRefNum: string,
}

export type GetConsumerSavedCardReqType={
    consumerPartyId?:string ,
    consumerUserId?:string,
    savedCardId?:string
}

export type GetConsumerSavedCardResType = {
            cardAlias: string,
            isPrimary?: boolean,
            maskedCardNumber: string,
            type: "TOP-UP",
            savedCardId: string
        }[]

export type CreateSavedCardReqType={
    type: "Credit",
    cardAlias: string,
    isPrimary?: true,
    cardNumber: string,
    expiryMonth: string,
    expiryYear: string
}


export type CreateSavedCardResType={
    savedCardId?:string
}

export type DeleteSavedCardReqType ={
    consumerId: string,
    savedCardId:string


}

export type DeleteSavedCardResType={

}

export type UpdateSavedCardReqType={
    cardAlias?: string,
    isPrimary?: boolean,
    savedCardId: string
}
export type UpdateSavedCardResType={
    savedCardId: string
}



export type LoyaltyPointTopupValidateReqType = {
    amount: string,
    currency: string,
    txnType: string,
    walletNum: string,
}
export type LoyaltyPointTopupValidateResType = {
    feeCategory: string,
    feeAmt: { value: number, currency: string },
    percentage?: number,
    paymentType: string,
    vatAmt: { value: number, currency: string }
}

export type LoyaltyPointTopupInitiateReqType = {
    amount: string,
    currency: string,
    txnType: string,
    walletNum: string,
}
export type LoyaltyPointTopupInitiateResType = {
    transactionReferenceId: string,
    mobileNumber: string,
    otpToken: string,
    fees: [],
}

export type LoyaltyPointTopupConfirmReqType = {
    amount: string,
    currency: string,
    walletNum: string,
    otpValue: string,
    otpToken: string,
    txnRefNumb: string,
}
export type LoyaltyPointTopupConfirmResType = {
    transactionStatus: string,
}




