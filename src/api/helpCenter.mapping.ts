import type {
  getCategoryReqType,
  getCategoryResType,
  getFAQbyCategoriesResType,
  getSearchResType,
  getLovCitiesReqType,
  getLovCitiesResType,
} from './helpCenter.types';
import type {APIResponseStructureType} from '../util/types';
import {
  getLovCarBrandReqType,
  getLovCarBrandResType,
  getLovCarColorReqType,
  getLovCarColorResType,
  getLovCarTypeReqType,
  getLovCarTypeResType,
} from './helpCenter.types';
import i18n from '../i18next/i18n';
import {APIResponseType} from 'urpay/types';

class HelpCenterMapping {
  validate: (req: Object) => any;

  constructor(validateFun) {
    this.validate = validateFun;
  }

  getMostViewedReq(req) {
    return req;
  }

  getMostViewedRes(res: APIResponseStructureType): APIResponseType & {body} {
    const body = res;
    return {
      withError: false,
      body: body,
    };
  }

  getCategoryReq(req: getCategoryReqType) {
    return req;
  }

  getCategoryRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: getCategoryResType} {
    const body = res;
    return {
      withError: false,
      body: body,
    };
  }

  getFAQbyCategoriesReq(req) {}

  getFAQbyCategoriesRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: getFAQbyCategoriesResType} {
    const body = res;
    return {
      withError: false,
      body: body,
    };
  }

  getSearchReq(req) {}

  getSearchRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: getSearchResType} {
    const body = res;
    return {
      withError: false,
      body: body,
    };
  }
  getCitiesReq(req: getLovCitiesReqType): any {
    return {};
  }

  getCitiesRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: getLovCitiesResType} {
    const body = res;
    const cities: any = [];
    body['005'].map((city) => {
      cities.push({label: city.label, value: city.label});
    });
    return {
      withError: false,
      body: cities,
    };
  }

  getOffersCityRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: getLovCitiesResType} {
    const body = res;
    const cities: any = [];
    body['005'].map((city) => {
      cities.push({label: city.label, value: city.value});
    });
    return {
      withError: false,
      body: cities,
    };
  }
  getCarBrandReq(req: getLovCarBrandReqType): any {
    return {};
  }

  getCarBrandRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: getLovCarBrandResType} {
    const body: any = res;
    const carBrands: any = [];

    body.map((brand) => {
      carBrands.push({
        label: i18n.language === 'ar' ? brand.name_ar : brand.name_en,
        value: brand.id + '+' + brand.name_ar + '+' + brand.name_en,
      });
    });
    return {
      withError: false,
      body: carBrands,
    };
  }
  getCarTypeReq(req: getLovCarTypeReqType): any {
    return {};
  }

  getCarTypeRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: getLovCarTypeResType} {
    const body: any = res;
    const carTypes: any = [];

    body.map((type) => {
      carTypes.push({
        label: i18n.language === 'ar' ? type.name_ar : type.name_en,
        value: type.id + '+' + type.name_ar + '+' + type.name_en,
      });
    });
    return {
      withError: false,
      body: carTypes,
    };
  }
  getCarColorReq(req: getLovCarColorReqType): any {
    return {};
  }

  getCarColorRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: getLovCarColorResType} {
    const body: any = res;
    const carColors: any = [];

    body.map((color) => {
      carColors.push({
        label: i18n.language === 'ar' ? color.name_ar : color.name_en,
        value: color.id + '+' + color.name_ar + '+' + color.name_en,
      });
    });
    return {
      withError: false,
      body: carColors,
    };
  }
}

export default HelpCenterMapping;
