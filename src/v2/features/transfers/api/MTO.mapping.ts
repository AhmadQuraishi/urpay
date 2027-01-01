/**
 * MTO API Mapping
 *
 * Dedicated mapping for MTO / H2H related endpoints.
 * Fully independent from `BeneficiariesMapping`.
 */

import type {APIResponseStructureType, APIResponseType} from 'src/types/utils';
import i18n from 'src/i18next/i18n';

import type {
  GetMTOsOffersReqType,
  GetMTOsOffersResType,
  GetSupportedMTOsReqType,
  GetSupportedMTOsResType,
  GetCurrencyMappingReqType,
  GetCurrencyMappingResType,
  GetH2HRequiredFieldsReqType,
  GetH2HRequiredFieldsResType,
  GetUnifiedBeneficiaryMtoFieldsReqType,
  GetUnifiedBeneficiaryMtoFieldsResType,
  GetCashbackListInquiryReqType,
  GetCashbackListInquiryResType,
} from './MTO.types';

class MTOMapping {
  validate: (res: APIResponseStructureType) => string | null;

  constructor(validateFun: (res: APIResponseStructureType) => string | null) {
    this.validate = validateFun;
  }

  GetMTOsOffersReq(req: GetMTOsOffersReqType): any {
    return {
      countryIso3Code: req.countryCode,
      currencyIso3Code: req.currency,
      deliveryOptionCode: req.deliveryOption,
    };
  }

  GetMTOsOffersRes(
    res: any
  ): {body: GetMTOsOffersResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body: {mtoOffers: body.mtoOffers}};
  }

  GetSupportedMTOsReq(req: GetSupportedMTOsReqType): any {
    return {
      countryCode: req.countryCode,
      currency: req.currency,
      deliveryOption: req.deliveryOption,
      journeyType: req.journeyType,
      bankCode: req.bankCode,
    };
  }

  GetSupportedMTOsRes(
    res: any
  ): {body: GetSupportedMTOsResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {
      withError: false,
      body: {
        mtos: body.mtos,
        mtosMetadata: body.mtosMetadata,
        defaultMto: body.defaultMto,
      },
    };
  }

  GetCurrencyMappingReq(req: GetCurrencyMappingReqType): any {
    return {
      isoCode: req.isoCode,
      mappedCode: req.mappedCode,
      mtoType: req.mtoType,
    };
  }

  GetCurrencyMappingRes(
    res: any
  ): {body: GetCurrencyMappingResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {
      withError: false,
      body: {
        isoCode: body.isoCode,
        mappedCode: body.mappedCode,
        mtoType: body.mtoType,
      },
    };
  }

  GetH2HRequiredFieldsReq(req: GetH2HRequiredFieldsReqType): any {
    return {
      bankId: req.bankId,
      country: req.country,
      deliveryOption: req.deliveryOption,
      mtoType: req.mtoType,
    };
  }

  GetH2HRequiredFieldsRes(
    res: any
  ): {body: GetH2HRequiredFieldsResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {
      withError: false,
      body: body.requiredFields.map((field: any) => ({
        allowableValues: field.allowableValues?.map((x: any) => ({
          label:
            field.fieldName === 'citizenship'
              ? i18n.language === 'ar'
                ? x.valueDescriptionAr
                : x.valueDescriptionEn
              : i18n.t(`H2H.${x.valueCode}`),
          value: x.valueCode,
          displayOrder: x.displayOrder,
        })),
        displayOrder: field.displayOrder,
        fieldDataType: field.fieldDataType,
        fieldDescriptionAr: field.fieldDescriptionAr,
        fieldDescriptionEn: field.fieldDescriptionEn,
        fieldMaxSize: field.fieldMaxSize,
        fieldMinSize: field.fieldMinSize,
        fieldName: field.fieldName,
        fieldValidation: field.fieldValidation,
      })),
    };
  }

  getUnifiedBeneficiaryMtoFieldsReq(
    req: GetUnifiedBeneficiaryMtoFieldsReqType
  ): any {
    return req;
  }

  getUnifiedBeneficiaryMtoFieldsRes(
    res: any
  ): {body: GetUnifiedBeneficiaryMtoFieldsResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body: body ?? {}};
  }

  GetCashbackListInquiryReq(req: GetCashbackListInquiryReqType): any {
    return {
      transactionRequestType: req.transactionRequestType,
    };
  }

  GetCashbackListInquiryRes(
    res: any
  ): {body: GetCashbackListInquiryResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body: body};
  }
}

export default MTOMapping;
