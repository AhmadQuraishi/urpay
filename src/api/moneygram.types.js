// @flow
import type {APIResponseType, WalletTypes} from '../util/types';
import {GetBeneficiariesReqType, GetBeneficiariesResType} from './beneficiaries.types';


export interface MoneyGramsInterface {
    getMoneyGramBeneficiaryDynamicFields(req: GetMoneyGramBeneficiaryDynamicFieldsReqType): Promise<{ body: GetMoneyGramBeneficiaryDynamicFieldsResType } & APIResponseType>,

    getMoneyGramLookup(req: GetMoneyGramLookupReqType): Promise<{ body: GetMoneyGramLookupResType } & APIResponseType>,

    validateMoneyGramTransfer(req: ValidateMoneyGramTransferReqType): Promise<{ body: ValidateMoneyGramTransferResType } & APIResponseType>

    executeMoneyGramTransfer(req: ExecuteMoneygramReqType): Promise<{ body: ExecuteMoneygramRestype } & APIResponseType>

    getMoneygramDetails(req: GetMoneyGramDetailsReqType): Promise<{ body: GetMoneyGramDetailsResTypes } & APIResponseType>

    canelMoneygram(req: CancelMoneygramReqType): Promise<{ body: CancelMoneygramResType } & APIResponseType>

    amendMoneygram(req: AmendMoneygramReqType): Promise<{ body: AmendMoneygramResType } & APIResponseType>
}


export type  GetMoneyGramBeneficiaryDynamicFieldsReqType = {
    receiveCountry: string,
    deliveryOption: string,
    receiveCurrency: string,
    receiveAgentID?: string,

}
export type GetMoneyGramBeneficiaryDynamicFieldsResType = {
    xmlTag: string,
    visibility: string,
    fieldLabel: string,
    displayOrder: number,
    fieldCategory: string,
    fieldCategoryLabel: string,
    dynamic: boolean,
    fieldMax: number,
    fieldMin: number,
    dataType: string,
    enumerated: boolean,
    defaultValue: string,
    validationRegEx: string,
    arrayName: string,
    arrayLength: number,
    exampleFormat: string,
    enumeratedValues: {
        enumeratedValueInfo:
            {
                value: string,
                label: string
            }[]

    }

}[]

export type GetMoneyGramLookupReqType = {
    countryCode?: string,
    returnCountriesList?: boolean,
    returnCountryCurrenciesList?: boolean,
    returnStatesList?: boolean,
    returnCurrenciesList?: boolean,
    returnDeliveryOptionsList?: boolean
}

export type GetMoneyGramLookupResType =
    {
        countriesList: {
            baseReceiveCurrency?: string,
            countryCode: string,
            countryLegacyCode?: string,
            countryName?: string,
            directedSendCountry?: boolean,
            isZipCodeRequired?: boolean,
            mgDirectedSendCountry?: boolean,
            receiveActive?: boolean,
            sendActive?: boolean
        }[],
        countryCurrenciesList:
            {
                agentManaged?: string,
                baseCurrency: string,
                checkDigitAlg?: string,
                countryCode: string,
                deliveryOption?: string,
                indicativeRateAvailable?: boolean,
                localCurrency: string,
                mgManaged?: string,
                receiveAgentAbbreviation?: string,
                receiveAgentId?: string,
                receiveCurrency: string,
                validationExprs?: string
            }[],
        statesList:
            {
                countryCode: string,
                stateProvinceCode: string,
                stateProvinceName?: string
            }[],
        currenciesList?:
            {
                currencyCode: string,
                currencyName?: string,
                currencyPrecision?: number
            }[],
        deliveryOptionsList?:
            {
                deliveryOption?: string,
                deliveryOptionId: number,
                deliveryOptionName?: string,
                dssOption?: string
            }[]


    }

export type  ValidateMoneyGramTransferReqType = {
    beneficiaryId: string,
    sourceConsumerId?: string,
    sourceWalletNumber?: string,
    deliveryOption?: string,
    sendAmount?: number,
    sendCurrency?: string,
    transactionRequestType?: 'PAY_MONEY_GRAM',
    promoCode?: string,
    purposeOfTransaction?: string,
    sourceOfIncome?: string,
    senderIntendedUseOfMGIServices?: string,
    destinationState?: string,
    receiveCountry?: string,
    receiveCurrency?: string,
    receiverFirstName: string,
    receiverMiddleName?: string,
    receiverLastName?: string,
    receiverLastName2?: string,
    receiverAddress?: string,
    receiverCity?: string,
    receiverPhoneNumber?: string,
    receiverDateOfBirth?: string,
    receiverCountryOfBirth?: string,
    receivercitizenship?: string,
    receiverIdNumber?: string,
    receiverIdType?: string,
    receiverIdIssuanceCountry?: string,
    receiverOccupation?: string,
    receiverRelationship?: string,
    receiverPhoneCountryCode: string,
    accountNumber: string,
    bankIdentifier: string,
    receiveAgentID?: string,
    receiverDynamicFields?: {
        keyValuePair?:
            {
                fieldName?: string,
                fieldValue?: string
            }[]

    }
}

export type ValidateMoneyGramTransferResType = {
    executeBody: any,
    token: string,
    feeInfo: {
        totalVatAmount: string,
        exchangeRateApplied: number,
        estimatedReceiveAmount?: number,
        estimatedReceiveCurrency?: string,
        estimatedExchangeRate?: number,
        validReceiveAmount?: number,
        validReceiveCurrency?: string,
        sendAmounts: {
            sendAmount: number,
            sendCurrency: string,
            totalSendFees: number,
            totalDiscountAmount: number,
            totalSendTaxes: number,
            totalAmountToCollect: number
        },
        receiveAmounts: {
            payoutCurrency: string,
            totalReceiveFees: number,
            totalReceiveTaxes: number,
            totalReceiveAmount: number
        }
    }
}

export type ExecuteMoneygramReqType = any;
export type ExecuteMoneygramRestype = {
    transactionReferenceId: string,
    referenceNumber: string,
    partnerConfirmationNumber: string,
    partnerName: string,
    expectedDateOfDelivery: string,
    transactionDateTime: string,
}

export type GetMoneyGramDetailsReqType = {
    txnRefNum: string,
    walletNum: string,
};
export type GetMoneyGramDetailsResType = {}

export type CancelMoneygramReqType = {
    txnRef: string,
    walletNum: string,
    reason: string,
}
export type CancelMoneygramResType = {}

export type AmendMoneygramReqType = {
    walletNum: string,
    txnRef: string,
    beneficiaryId: string,
    firstName: string,
    middleName: string,
    lastName: string,
    lastName2: string,

}
export type AmendMoneygramResType = {}

/**
 * type: transactionRequestType
 * status: moneygramTransactionInfo.transactionStatus
 * reference: transactionReferenceNumber,
 * date: transactionDateAndTime,
 * benefiicary: moneygramTransactionInfo.receiverFirstName & lastName
 * Amount In SAR: moneygramTransactionInfo.sendAmountInfo.sendAmount.value,
 * ---------
 * Moneygram Reference: moneygramTransactionInfo.referenceNumber,
 * delivery option, receiverCountry
 * if(we have iban), left: receiveAgentName, right: IBAN
 * receiveAmount(currency), 1SAR = exchangeRateApplied
 * Transfer Fees(SAR):sendAmountInfo.totalSendFees, VAT(SAR): sendAmountInfo.totalSendTaxes
 * Discount Applied (SAR) totalDiscountAmount
 * Reciever Fees (XXX) totalReceiveFees, Reciever Taxes (XXX) totalReceiveTaxes
 */


