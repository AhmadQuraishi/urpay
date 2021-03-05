import type { APIResponseStructureType, APIResponseType } from "../util/types";
import type {
  GetMoneyGramBeneficiaryDynamicFieldsReqType,
  GetMoneyGramBeneficiaryDynamicFieldsResType,
  GetMoneyGramLookupReqType,
  GetMoneyGramLookupResType,
  ValidateMoneyGramTransferReqType,
  ValidateMoneyGramTransferResType
} from "./moneygram.types";


class MoneyGramMapping {
  validate: (res: APIResponseStructureType)=>*;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getMoneyGramBeneficiaryDynamicFieldsReq(req: GetMoneyGramBeneficiaryDynamicFieldsReqType): any {
    return ({
      receiveCountry: req.receiveCurrency,
      deliveryOption: req.deliveryOption,
      receiveCurrency: req.receiveCurrency,
    });
  }

  getMoneyGramBeneficiaryDynamicFieldsRes(res: any): { body: GetMoneyGramBeneficiaryDynamicFieldsResType } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return ({
        withError: true,
        errorCode: validate,
        body: null,
      });
    }

    return ({
      body: body.map(element => (
        {
          xmlTag: element.xmlTag,
          visibility: element.visibility,
          fieldLabel: element.fieldLabel,
          displayOrder: element.displayOrder,
          fieldCategory: element.fieldCategory,
          fieldCategoryLabel: element.fieldCategoryLabel,
          dynamic: element.dynamic,
          fieldMax: element.fieldMax,
          fieldMin: element.fieldMin,
          dataType: element.dateType,
          enumerated: element.enumerated,
          defaultValue: element.defaultValue,
          validationRegEx: element.validationRegEx,
          arrayName: element.arrayName,
          arrayLength: element.arrayLength,
          exampleFormat: element.exampleFormat,
          enumeratedValues: {
            enumeratedValueInfo: element.enumeratedValues.enumeratedValueInfo.map(innerElement => ({

              value: innerElement.value,
              label: innerElement.label,
            })),
          },

        })),
    });


  }

  getMoneyGramLookupReq(req: GetMoneyGramLookupReqType): any {
    return ({
      countryCode: req.countryCode,
      returnCountriesList: req.returnCountriesList,
      returnCountryCurrenciesList: req.returnCountryCurrenciesList,
      returnStatesList: req.returnStatesList,
      returnCurrenciesList: req.returnCurrenciesList,
      returnDeliveryOptionsList: req.returnDeliveryOptionsList,
    });
  }

  getMoneyGramLookupRes(res: any): { body: GetMoneyGramBeneficiaryDynamicFieldsResType } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return ({
        withError: true,
        errorCode: validate,
        body: null,
      });
    }

    return ({
      body: {

        countriesList: body.countriesList.map(element => ({

          baseReceiveCurrency: element.baseReceiveCurrency,
          countryCode: element.countryCode,
          countryLegacyCode: element.countryLegacyCode,
          countryName: element.countryName,
          directedSendCountry: element.directedSendCountry,
          isZipCodeRequired: element.isZipCodeRequired,
          mgDirectedSendCountry: element.mgDirectedSendCountry,
          receiveActive: element.receiveActive,
          sendActive: element.sendActive,
        }))
        ,
        countryCurrenciesList: body.countryCurrenciesList.map(element => ({
          agentManaged: element.mgManaged,
          baseCurrency: element.baseCurrency,
          checkDigitAlg: element.checkDigitAlg,
          countryCode: element.countryCode,
          deliveryOption: element.deliveryOption,
          indicativeRateAvailable: element.indicativeRateAvailable,
          localCurrency: element.localCurrency,
          mgManaged: element.mgManaged,
          receiveAgentAbbreviation: element.receiveAgentAbbreviation,
          receiveAgentId: element.receiveAgentId,
          receiveCurrency: element.receiveCurrency,
          validationExprs: element.validationExprs,
        }))
        ,
        statesList: body.statesList.map(element => ({
          countryCode: element.countryCode,
          stateProvinceCode: element.stateProvinceCode,
          stateProvinceName: element.stateProvinceName,
        }))
        ,
        currenciesList :body.currenciesList.map(element=>({

            currencyCode: element.countryCode,
            currencyName: element.currencyName,
            currencyPrecision: element.currencyPrecision,
          }))
        ,
        deliveryOptionsList:body.deliveryOptionsList.map(element=>({

            deliveryOption: element.deliveryOption,
            deliveryOptionId:element.deliveryOptionId,
            deliveryOptionName : element.deliveryOptionName,
            dssOption: element.dssOption,
      }))


      }
    })


}

   validateMoneyGramTransferReq(req: ValidateMoneyGramTransferReqType): any {

   }

  validateMoneyGramTransferRes(res: any): { body: ValidateMoneyGramTransferResType } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return ({
        withError: true,
        errorCode: validate,
        body: null,
      });
    }

    return ({})}

}


export default MoneyGramMapping;
