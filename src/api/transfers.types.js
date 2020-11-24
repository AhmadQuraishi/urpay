// @flow

import type {APIResponseType} from "../util/types";
import type {GetConsumerDetailsResType} from "./consumerMng.types";

export interface TransfersInterface {
    walletToWalletValidation(req: WalletToWalletValidationReqType): Promise<{ body: WalletToWalletValidationResType } & APIResponseType>,

    walletToWalletExecution(req: WalletToWalletExecutionReqType): Promise<{ body: WalletToWalletExecutionResType } & APIResponseType>,

    walletToMerchantValidation(req: WalletToMerchantValidationReqType): Promise<{ body: WalletToMerchantValidationResType } & APIResponseType>,

    walletToMerchantExecution(req: WalletToMerchantExecutionReqType): Promise<{ body: WalletToMerchantExecutionResType } & APIResponseType>,

    walletToMobileValidation(req: WalletToMerchantValidationReqType): Promise<{ body: WalletToMerchantValidationResType } & APIResponseType>,

    walletToMobileExecution(req: WalletToMerchantExecutionReqType): Promise<{ body: WalletToMerchantExecutionResType } & APIResponseType>,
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
    feeCategory: string,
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


export type WalletToMerchantValidationReqType = {
    amt: number,
    currency: string,
    consumerId: number,
    paymentType: string,
    sourceWalletNum?: string,
    targetTerminalId: number,
}

export type WalletToMerchantValidationResType = Array<{
    feeCategory: string,
    feeAmt: { value: number, currency: string },
    percentage?: number,
    paymentType: string,
    vatAmt: { value: number, currency: string }
}>


export type WalletToMerchantExecutionReqType = {
    amt: number,
    currency: string,
    paymentDescription: string,
    paymentPurposeCode: string,
    paymentType: string,
    sourceWalletNum: string,
    targetTerminalId: number,
}

export type WalletToMerchantExecutionResType = {
    newBalance: { value: number, currency: string },
    transactionId: string,
}


export type WalletToMobileValidationReqType = {
    amt: number,
    currency: string,
    consumerId: number,
    paymentType: string,
    sourceWalletNum: string,
    targetMobileNum: number,
}

export type WalletToMobileValidationResType = Array<{
    feeCategory: string,
    feeAmt: { value: number, currency: string },
    percentage?: number,
    paymentType: string,
    vatAmt: { value: number, currency: string }
}>


export type WalletToMobileExecutionReqType = {
    amt: number,
    currency: string,
    paymentDescription: string,
    paymentPurposeCode: string,
    paymentType: string,
    sourceWalletNum: string,
    targetMobileNum: number,
}

export type WalletToMobileExecutionResType = {
    newBalance: { value: number, currency: string },
    transactionId: string,
}

