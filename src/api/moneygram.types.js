

// @flow
import type {APIResponseType, WalletTypes} from '../util/types';
import { GetBeneficiariesReqType, GetBeneficiariesResType } from "./beneficiaries.types";


export interface MoneyGrams {
  getMoneyGramBeneficiaryDynamicFieldsRes(req: GetMoneyGramBeneficiaryDynamicFieldsReqType): Promise<{ body: GetMoneyGramBeneficiaryDynamicFieldsReqType } & APIResponseType>,
  getMoneyGramLookupResType(req: GetMoneyGramLookupReqType): Promise<{ body: GetMoneyGramLookupResType } & APIResponseType>,

}



export type  GetMoneyGramBeneficiaryDynamicFieldsReqType = {
  receiveCountry: string,
  deliveryOption:"WILL_CALL"|"HDS_USD, HDS_LOCAL"|"HOME_DELIVERY"|"CARD_DEPOSIT"|"BANK_DEPOSIT"|"OTHER",
  receiveCurrency:string,

}
export type GetMoneyGramBeneficiaryDynamicFieldsResType = {


  xmlTag: string,
  visibility: "REQ"|"OPT"|"SUP_OPT"|"NOT_ALL ",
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

export type GetMoneyGramLookupReqType={
  countryCode?:string,
  returnCountriesList?:boolean,
  returnCountryCurrenciesList?:boolean,
  returnStatesList?:boolean,
  returnCurrenciesList?:boolean,
  returnDeliveryOptionsList?:boolean
}

export type GetMoneyGramLookupResType=
{
  countriesList: [
    {
      baseReceiveCurrency?: string,
      countryCode: string,
      countryLegacyCode?: string,
      countryName?: string,
      directedSendCountry?: "Y"|"N",
      isZipCodeRequired?: "Y"|"N",
      mgDirectedSendCountry?: "Y"|"N",
      receiveActive?: "Y"|"N",
      sendActive?: "Y"|"N"
    }
  ],
  countryCurrenciesList:
    {
      agentManaged?: string,
      baseCurrency: string,
      checkDigitAlg?: string,
      countryCode: string,
      deliveryOption?: string,
      indicativeRateAvailable?: "Y"|"N",
      localCurrency: string,
      mgManaged?: string,
      receiveAgentAbbreviation?: string,
      receiveAgentId?: string,
      receiveCurrency: string,
      validationExprs?: string
    }[]
  ,
  statesList:
    {
      countryCode: string,
      stateProvinceCode: string,
      stateProvinceName?: string
    }[]
  ,
  currenciesList?:
    {
      currencyCode: string,
      currencyName?: string,
      currencyPrecision?: number
    }[]
  ,
  deliveryOptionsList?:
    {
      deliveryOption?: string,
      deliveryOptionId: number,
      deliveryOptionName?: string,
      dssOption?: string
    }[]


}
