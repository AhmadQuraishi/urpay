// @flow

import type {APIResponseType} from '../util/types';
import type {GetConsumerDetailsResType} from './consumerMng.types';

export interface TransfersInterface {
    walletToWalletValidation(req: WalletToWalletValidationReqType): Promise<{ body: WalletToWalletValidationResType } & APIResponseType>,

    walletToWalletExecution(req: WalletToWalletExecutionReqType): Promise<{ body: WalletToWalletExecutionResType } & APIResponseType>,

    walletToMerchantValidation(req: WalletToMerchantValidationReqType): Promise<{ body: WalletToMerchantValidationResType } & APIResponseType>,

    walletToMerchantExecution(req: WalletToMerchantExecutionReqType): Promise<{ body: WalletToMerchantExecutionResType } & APIResponseType>,

    walletToMobileValidation(req: WalletToMobileValidationReqType): Promise<{ body: WalletToMobileValidationResType } & APIResponseType>,

    walletToMobileExecution(req: WalletToMobileExecutionReqType): Promise<{ body: WalletToMobileExecutionResType } & APIResponseType>,

    transactionHistory(req: TransactionHistoryReqType): Promise<{ body: TransactionHistoryResType } & APIResponseType>,

    transactionDetails(req: TransactionDetailsReqType): Promise<{ body: TransactionDetailsResType } & APIResponseType>,

    moneyGift(req: MoneyGiftReqType): Promise<{ body: MoneyGiftResType } & APIResponseType>,

    walletToBankValidation(req: WalletToBankValidateReqType): Promise<{ body: WalletToBankValidateResType } & APIResponseType>,

    walletToBankExecute(req: WalletToBankExecuteReqType): Promise<{ body: WalletToBankExecuteResType } & APIResponseType>,
}

export type WalletToWalletValidationReqType = {
    amt: number,
    currency: string,
    consumerId: string,
    paymentType: string,
    sourceWalletNum: string,
    targetWalletNum: string,
}

export type WalletToWalletValidationResType = {
    feeCategory: string,
    feeAmt: { value: number, currency: string },
    percentage?: number,
    paymentType: string,
    vatAmt: { value: number, currency: string }
}[]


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
    qrType: string,
}

export type WalletToMerchantValidationResType = {
    feeCategory: string,
    feeAmt: { value: number, currency: string },
    percentage?: number,
    paymentType: string,
    vatAmt: { value: number, currency: string }
}[]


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
    paymentType: string,
    sourceWalletNum: string,
    targetMobileNum: number,
}

export type WalletToMobileValidationResType = {
    feeCategory: string,
    feeAmt: { value: number, currency: string },
    percentage?: number,
    paymentType: string,
    vatAmt: { value: number, currency: string }
}[]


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

export type TransactionHistoryReqType = {
    walletNum: string,
    offset: number,
    limit: number,
    dateFrom: string,
    dateTo: string,
    type?: string,
    sign?: string
}

export type TransactionHistoryResType = {
    transactionsCount: number,
    transactions: {
        title: string,
        data: {
            amount: {
                currency: string,
                value: number
            },
            billNumber: number,
            billerId: number,
            cardSuffix: number,
            counterpartIBAN: string,
            counterpartMobileNumber: string,
            counterpartPartyNameAr: string,
            counterpartPartyNameEn: string,
            feeAmount: {
                currency: string,
                value: number
            },
            parentTransactionReferenceNumber: number,
            transactionDateAndTime: string,
            transactionReferenceId: number,
            transactionRequestType: string,
            transactionType: string,
            logo?: string,
            vatAmount: {
                currency: string,
                value: number
            }
        }[]
    }[]
}

export type MoneyGiftReqType = {
    amount: number,
    currency: string,
    sourceWalletNumber: string,
    targetMobileNumber: string,
    transactionRequestType: string,
}

export type MoneyGiftResType = {
    transactionReferenceId: string,
}

export type TransactionDetailsReqType = {
    walletNumber: string,
    trxRefNum: string
}

export type TransactionDetailsResType = {
  amount: { value: number, currency: string },
  billNumber: string,
  billerId: string,
  cardSuffix: string,
  counterpartIBAN: string,
  counterpartMobileNumber: string,
  counterpartPartyNameAr: string,
  counterpartPartyNameEn: string,
  feeAmount: {
    value: number,
    currency: string,
  },
    originalAmount:{ value: number, currency: string },
  parentTransactionReferenceNumber: string,
  transactionDateAndTime: string,
  transactionReferenceId: string,
  externalTransactionId?: string,
  transactionRequestType: string,
  transactionType: string,
  vatAmount: {
    value: number,
    currency: string,
  },
    vpan:string,
}

export type WalletToBankValidateReqType = {
    amount: number,
    currency: string,
    sourceWalletNumber: string,
    targetAdhocBeneficiaryFullName: string,
    targetAdhocBeneficiaryIBAN: string,
    transactionRequestType: string,
}

export type WalletToBankValidateResType = {
    feeCategory: string,
    feeAmt: { value: number, currency: string },
    percentage?: number,
    paymentType: string,
    vatAmt: { value: number, currency: string }
}[]

export type WalletToBankExecuteReqType = {
    amount: number,
    currency: string,
    sourceWalletNumber: string,
    targetAdhocBeneficiaryFullName: string,
    targetAdhocBeneficiaryIBAN: string,
    transactionRequestType: string,
    targetAdhocBeneficiaryBankCode: string,
    transactionDescription: string,
    transactionPurpose: string,
}

export type WalletToBankExecuteResType = {
    txnRef: string,
    bankTxnId: string,
    transactionStatus: string,
}


