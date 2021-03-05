// @flow
import type { APIResponseType, WalletTypes } from "../util/types";
import { GetBeneficiariesReqType, GetBeneficiariesResType } from "./beneficiaries.types";


export interface MoneyGrams {
  getMoneyGramBeneficiaryDynamicFieldsRes(req: GetMoneyGramBeneficiaryDynamicFieldsReqType): Promise<{ body: GetMoneyGramBeneficiaryDynamicFieldsReqType } & APIResponseType>,

  getMoneyGramLookupResType(req: GetMoneyGramLookupReqType): Promise<{ body: GetMoneyGramLookupResType } & APIResponseType>,

  validateMoneyGramTransferReqType(req: ValidateMoneyGramTransferReqType): Promise<{ body: ValidateMoneyGramTransferResType } & APIResponseType>
}


export type  GetMoneyGramBeneficiaryDynamicFieldsReqType = {
  receiveCountry: string,
  deliveryOption: "WILL_CALL" | "HDS_USD, HDS_LOCAL" | "HOME_DELIVERY" | "CARD_DEPOSIT" | "BANK_DEPOSIT" | "OTHER",
  receiveCurrency: string,

}
export type GetMoneyGramBeneficiaryDynamicFieldsResType = {


  xmlTag: string,
  visibility: "REQ" | "OPT" | "SUP_OPT" | "NOT_ALL ",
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
    countriesList: [
      {
        baseReceiveCurrency?: string,
        countryCode: string,
        countryLegacyCode?: string,
        countryName?: string,
        directedSendCountry?: "Y" | "N",
        isZipCodeRequired?: "Y" | "N",
        mgDirectedSendCountry?: "Y" | "N",
        receiveActive?: "Y" | "N",
        sendActive?: "Y" | "N"
      }
    ],
    countryCurrenciesList:
      {
        agentManaged?: string,
        baseCurrency: string,
        checkDigitAlg?: string,
        countryCode: string,
        deliveryOption?: string,
        indicativeRateAvailable?: "Y" | "N",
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
    deliveryOption?: "WILL_CALL" | "HDS_USD, HDS_LOCAL" | "HOME_DELIVERY" | "CARD_DEPOSIT" | "BANK_DEPOSIT" | "OTHER",
    sendAmount?: number,
    sendCurrency?: string,
    transactionRequestType?:"PAY_MONEY_GRAM",
    promoCode?: string,
    purposeOfTransaction?: string,
    sourceOfIncome?: string,
    senderIntendedUseOfMGIServices?: "BUSINESS_RELATED"|"CHARITY_SUPPORT"|"FAMILY_FRIENDS_SUPPORT"|"THIRD_PARTY",
    destinationState?: string,
    receiveCountry?: string,
    receiveCurrency?: string,
    receiverFirstName: string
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
  transactionRequestType?:string,
  promoCode?: string,
  deliveryOption?: string,
  receiveCountry?:string,
  receiveCurrency?: string,
  destinationState?:string,
  mgiTransactionSessionID?: string,
  purposeOfTransaction?: string,
  senderIntendedUseOfMGIServices?:string,
  receiverInfo?: {
    firstName?: string,
    middleName?:string,
    lastName?: string,
    lastName2?: string,
    address?: string,
    city?:string,
    phoneNumber?: string,
    dob?:string,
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


