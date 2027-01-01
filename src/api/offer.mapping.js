// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import {
  GetOffersListResType,
  GetOfferDetailResType,
  GetAllOffersListResType,
  GetOffersGroupReqType,
  GetOffersBySearchResType,
} from './offer.types';
import type {
  GetOfferDetailReqType,
  GetOffersBySearchReqType,
  GetOffersGroupResType,
  GetOffersListReqType,
} from './offer.types';
import {Util} from 'urpay/utils';
import i18n from '../i18next/i18n';

class OfferMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }
  getOfferListReq(req: GetOffersListReqType) {
    return {
      sortOption: req.sortOption,
      offertype: req.offertype,
      offergroup: req.offergroup,
      city: req.city,
      personaId: req.personaId,
      offercategory: req.offercategory,
      pageoffset: req.pageoffset,
      location: {
        latitude: req.location.latitude,
        longitude: req.location.longitude,
      },
    };
  }
  getOfferListRes(
    res: any
  ): {body: GetOffersListResType | null} & APIResponseType {
    const body = res;
    const validate = null;
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    let offerslength = body[body.length - 1];
    let newbody = body.slice(0, body.length - 1);
    const offers = body?.map((item) => ({
      offerTitle:
        i18n.language === 'ar' ? item.description_ar : item.description,
      description:
        i18n.language === 'ar' ? item.description_ar : item.description,
      shortDescription:
        i18n.language === 'ar'
          ? item.short_description_ar
          : item.short_description_en,
      backgroundUrl: item.image_en[0]?.url,
      merchantName:
        i18n.language === 'ar' ? item.merchant.name_ar : item.merchant.name,
      merchantType: item.merchant.Type,
      offerTag: item.offertag,
      logoUrl: item.merchant.logo1[0].url,
      website: item.merchant.website,
      id: item._id,
      offercategory: item.offercategory[0]?.val11,
      offerType: item.type,
      bodyText: i18n.language === 'ar' ? item.bodytext_ar : item.bodyText,
      to: item.to,
      promoCode: item.promocode,
      location: {
        lat: item.branches?.[0]?.location?.latitude,
        long: item.branches?.[0]?.location?.longitude,
      },
      howToRedeem:
        i18n.language === 'ar' ? item.howtoredeem_ar : item.howtoredeem,
      termsAndCondition:
        i18n.language === 'ar'
          ? item.termsandcondition_ar
          : item.termsandcondition,
    }));
    return {
      withError: false,
      body: {
        offers: offers ?? [],
        length: offerslength,
      },
    };
  }
  getAllOffersListReq(req: GetAllOffersListReqType) {
    return {
      offercategory: req.offercategory,
      city: req.city,
      personaId: req.personaId,
    };
  }
  getAllOffersListRes(
    res: any
  ): {body: GetAllOffersListResType | null} & APIResponseType {
    const body = res;
    const validate = null;
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    const offers = body.map((item) => ({
      //  offerTitle: item.offer_group[0].name_en,
      //  backgroundUrl: item?.image_en[0]?.url,
      // description: item.merchant.description,
      offerTag: item.offertag,
      logoUrl: item?.merchant[0]?.logo1,
      website: item.merchant.website,
      id: item._id,
      offercategory: item.offercategory[0]?.val11,
    }));
    return {
      withError: false,
      body: {
        offers: offers,
      },
    };
  }
  getOfferBySearchReq(req: GetOffersBySearchReqType) {
    return {
      offername: req.offername,
      offertype: req.offertype,
    };
  }

  getOfferBySearchRes(
    res: any
  ): {body: GetOffersBySearchResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = null; // this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    const offers = res.map((item) => ({
      name_en: item.name_en,
      name_ar: item.name_ar,
      offerTag: item.offertag,
      title: i18n.language === 'ar' ? item.description_ar : item.description,
      logoUrl: item?.merchant?.logo1[0].url,
      id: item._id,
      offerTitle:
        i18n.language === 'ar' ? item.description_ar : item.description,
      description:
        i18n.language === 'ar' ? item.description_ar : item.description,
      shortDescription:
        i18n.language === 'ar'
          ? item.short_description_ar
          : item.short_description_en,
      backgroundUrl: item.image_en[0]?.url,
      merchantName:
        i18n.language === 'ar' ? item.merchant.name_ar : item.merchant.name,
      merchantType: item.merchant.Type,
      website: item.merchant.website,
      offercategory: item.offercategory[0]?.val11,
      offerType: item.type,
      bodyText: i18n.language === 'ar' ? item.bodyText_ar : item.bodyText,
      to: item.to,
      promoCode: item.promocode,
      location: {
        lat: item.branches?.[0]?.location?.latitude,
        long: item.branches?.[0]?.location?.longitude,
      },
      howToRedeem:
        i18n.language === 'ar' ? item.howtoredeem_ar : item.howtoredeem,
      termsAndCondition:
        i18n.language === 'ar'
          ? item.termsandcondition_ar
          : item.termsandcondition,
    }));

    return {
      withError: false,
      body: {
        offers: offers,
      },
    };
  }

  getOfferDetailsReq(req: GetOfferDetailReqType) {
    return {
      id: req._id,
    };
  }
  getOfferDetailsRes(
    res: any
  ): {body: GetOfferDetailResType | null} & APIResponseType {
    const body = res;
    const validate = null;
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    const details = body.map((item) => ({
      offerGroupName: i18n.language === 'ar' ? item.name_ar : item.name_en,
      offerGroupIcon: item.val5,
      offerKey: item.val4,
    }));
    return {
      withError: false,
      body: {
        details: details,
      },
    };
  }

  getOfferGroupsReq(req: GetOffersGroupReqType) {
    return {
      id: req._id,
    };
  }
  getOfferGroupsRes(
    res: any
  ): {body: GetOffersGroupResType | null} & APIResponseType {
    const body = res;
    const validate = null;
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    const details = body.map((item) => ({
      offerGroupName: i18n.language === 'ar' ? item.name_ar : item.name_en,
      offerGroupIcon: item.val5,
      offerKey: item.val4,
      id: item.id,
    }));
    return {
      withError: false,
      body: {
        details: details,
      },
    };
  }
}
export default OfferMapping;
