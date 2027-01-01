import type {APIResponseStructureType} from '../util/types';
import _ from 'lodash';
import {CurrenciesOptionsRequest, DeliveryOptionsRequest} from './manage-mto.types';
import i18n from 'src/i18next/i18n';
import languageUtil from 'src/util/languageUtil';

class ManageMTOMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getDeliveryOptionsReq(req: DeliveryOptionsRequest): any {
    return {
      countryIso3Code: req.countryCode,
      //mtoType: req.mtoType,
      limit: req.limit || 100,
      offset: req.offset || 0,
    };
  }

  getCurrenciesReq(req: CurrenciesOptionsRequest): any {
    return {
      countryIso3Code: req.countryIso3Code,
      limit: req.limit || 100,
      offset: req.offset || 0,
      deliveryOptionCode: req.deliveryOptionCode,
    };
  }

  getDeliveryOptionRes(res: any): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body.deliveryOptions.map((x) => ({
        label: i18n.language === 'ar'
          ? x.deliveryOptionNameAr
          : x.deliveryOptionNameEn,
        value: x.deliveryOptionCode,
        ...x,
      })),
    };
  }

  getCurrenciesRes(res: any): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body.currencies.map((x) => ({
        label: i18n.language === 'ar' ? x.currencyNameAr : x.currencyNameEn,
        value: x,
        ...x,
      })),
    };
  }

  getMTOsRes(res): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body.mtos,
    };
  }

  getBankListRes(res): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body,
    };
  }

  getCountryListReq(mtoType: string = undefined, offset: number = 0): any {
    return {limit: 150, mtoType, offset};
  }

  getCountryListRes(res1: any, res2: any): any {
    const validate1 = this.validate(res1.header);
    const validate2 = this.validate(res2.header);
    if (validate1 !== null || validate2 !== null) {
      return {
        withError: true,
        errorCode: validate1 || validate2,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        countriesList: _.sortBy(res1.body.countries.concat(res2.body.countries), (x) => x.orderSequence)?.map(
          (element) => ({
            countryCode: element.countryIso3Code,
            countryName: languageUtil.translate({
              ar: element.countryNameAr,
              en: element.countryNameEn,
            }),
            isMostUsed: element.isMostUsed,
            countryNameEng: element.countryNameEn,
            // 'countryNameInReverseLocale' must be reversed e.g.
            // for app language english it should be in arabic and vice versa
            // Do not change it!
            countryNameInReverseLocale: languageUtil.translate({
              en: element.countryNameAr,
              ar: element.countryNameEn,
            }),
          }),
        ),
      },
    };
  }
}

export default ManageMTOMapping;
