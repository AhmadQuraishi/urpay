// @flow
import type {APIResponseType, WalletTypes} from '../util/types';
import {GetBeneficiariesReqType, GetBeneficiariesResType} from './beneficiaries.types';


export interface MoneyGramsInterface {
    getMoneyGramBeneficiaryDynamicFields(req: GetMoneyGramBeneficiaryDynamicFieldsReqType): Promise<{ body: GetMoneyGramBeneficiaryDynamicFieldsReqType } & APIResponseType>,

    getMoneyGramLookup(req: GetMoneyGramLookupReqType): Promise<{ body: GetMoneyGramLookupResType } & APIResponseType>,

    validateMoneyGramTransfer(req: ValidateMoneyGramTransferReqType): Promise<{ body: ValidateMoneyGramTransferResType } & APIResponseType>
}


export type  GetMoneyGramBeneficiaryDynamicFieldsReqType = {
    receiveCountry: string,
    deliveryOption: string,
    receiveCurrency: string,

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
    dataType: boolean,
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
    request: {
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
        receiverDynamicFields?: {
            keyValuePair?:
                {
                    fieldName?: string,
                    fieldValue?: string
                }[]

        }
    }
}

export type ValidateMoneyGramTransferResType = {
    sourceWalletNumber?: string,
    transactionRequestType?: string,
    promoCode?: string,
    deliveryOption?: string,
    receiveCountry?: string,
    receiveCurrency?: string,
    destinationState?: string,
    mgiTransactionSessionID?: string,
    purposeOfTransaction?: string,
    senderIntendedUseOfMGIServices?: string,
    receiverInfo?: {
        firstName?: string,
        middleName?: string,
        lastName?: string,
        lastName2?: string,
        address?: string,
        city?: string,
        phoneNumber?: string,
        dob?: string,
        countryOfBirth?: string,
        citizenship?: string,
        idNumber?: string,
        idType?: string,
        idIssuanceCountry?: string,
        occupation?: string,
        relationship?: string,
        dynamicFields?: {
            keyValuePair?: [
                {
                    fieldName?: string,
                    fieldValue?: string
                }
            ]
        }
    },
    senderInfo: {
        firstName: string,
        lastName: string,
        address: string,
        city: string,
        phoneNumber: string,
        country: string,
        occupation: string,
        idNumber: string,
        idType: string,
        idIssuanceCountry: string,
        dob: string,
        countryOfBirth: string,
        nationality: string,
        gender: string,
        sourceOfIncome: string
    },
    feeInfo: {
        exchangeRateApplied: number,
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


