// @flow

import Env from '../../env';
import {
  ApplicationVersionValidationReqType,
  ConsumerContactsFilter2ResType,
  GetConsumersChatProfilesReqType,
  GetConsumersChatProfilesResType,
  GetSplashScreenResType,
  GetLOVsReqType,
  GetFirebaseEGiftCardsResType,
  GetFirebaseEGiftCardsReqType,
} from './general.types';
import type {ConsumerFrequentContactsDetailsInquirReqType} from './authentication.types';
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  AddToApplePayReqType,
  GetAdsReqType,
  LOVReqType,
} from './general.types';
import i18n from 'src/i18next/i18n';
import languageUtil from 'urpay/utils/languageUtil';

class GeneralMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  consumerContactsFilterReq(req: ConsumerContactsFilterReqType) {
    return {
      mobileContacts: req.mobileContacts,
    };
  }

  consumerContactsFilterRes(
    res: *
  ): {body: ConsumerContactsFilterResType} & APIResponseType {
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
      body: {
        activeMobileContacts: body.activeMobileContacts,
      },
    };
  }

  consumerContactsFilterRes2(
    res: *
  ): {body: ConsumerContactsFilter2ResType} & APIResponseType {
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
      body: {
        activeMobileContacts: body.activeMobileContacts,
      },
    };
  }

  getFirebaseEGiftCardsListRes(
    res: GetFirebaseEGiftCardsResType,
    data: GetFirebaseEGiftCardsReqType
  ) {
    return res.map((occasion) => ({
      code: occasion?.code,
      phraseKey: occasion?.phraseKey,
      startDate: occasion?.startDate,
      endDate: occasion?.endDate,
      status: occasion?.status,
      cards: occasion?.cards.map((card) => ({
        code: card?.code,
        imgUrl: card?.imgUrl,
        color: card?.color,
        bgUrl: card?.bgUrl,
      })),
    }));
  }

  getPromotionsListReq(req) {
    return req;
  }

  getFirebasePromotionsListRes(res, data) {
    return res.map((elm) => ({
      link: elm?.action,
      parentLink: elm?.content?.parentLink,
      entityParams: elm?.content?.entityParams,
      text_2: elm?.content?.body,
      text_1: '',
      text_1_color: elm?.content?.color,
      text_2_color: elm?.content?.color,
      img: languageUtil.translate(
        {ar: elm?.ar_url1 || elm?.ar_url, en: elm?.en_url1 || elm?.en_url},
        elm?.en_url
      ),
      linkType: elm?.linkType || null,
      os: elm?.os,
      name: elm?.name,
    }));
  }

  getPromotionsListRes(res) {
    return res.map((elm) => ({
      link: elm.content.link,
      parentLink: elm.content.parentLink,
      entityParams: elm.content.entityParams,
      text_2: elm.content.body,
      text_1: elm.content.title,
      text_1_color: elm.content.color,
      text_2_color: elm.content.color,
      img: '',
      // Env.BASE_URL_STRIP_1 + elm.media?.url,
      pageId: elm.pageId,
      linkType: elm?.content?.linkType,
      name: elm?.content?.name,
    }));
  }

  updateProfileImgReq(req) {
    return req;
  }

  updateProfileImgRes(res) {
    return res;
  }

  getLOVReq(req: LOVReqType) {
    return {
      lookupAttribute01: req.att1,
      lookupAttribute02: req.att2,
      lookupAttribute03: req.att3,
      lookupAttribute04: req.att4,
      lookupItemCode: req.itemCode,
      lookupType: req.type,
    };
  }

  getLOVRes(res) {
    const header = res.header;
    const body = res.body;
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
      body: body.map((x) => ({
        att1: x.att1,
        att2: x.att2,
        att3: x.att3,
        att4: x.att4,
        code: x.code,
        nameEn: x.nameEn,
        nameAr: x.nameAr,
      })),
    };
  }

  getBanksListReq(req) {
    return req;
  }

  getBanksListRes(res) {
    const header = res.header;
    const body = res.body;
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
      body: body.banks.map((x) => ({
        IBANprefix: x.IBANprefix,
        code: x.code,
        id: x.id,
        nameAr: x.nameAr,
        nameEn: x.nameEn,
      })),
    };
  }

  addToApplePayReq(req: AddToApplePayReqType) {
    return {
      nonce: req.nonce,
      nonceSignature: req.nonceSignature,
      apexCertificates: req.apexCertificates,
      networkName: req.networkName || 'Visa',
      vpan: req.vpan,
      productType: req.productType,
    };
  }

  addToApplePayRes(res) {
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

  consumerFrequentContactsDetailsInquirReq(
    req: ConsumerFrequentContactsDetailsInquirReqType
  ) {
    return {
      walletId: req,
    };
  }

  consumerFrequentContactsDetailsInquirRes(res) {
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
      body: {
        contacts: body.contacts.map((element) => ({
          count: element.count,
          otherPartyId: element.otherPartyId,
          otherWalletId: element.otherWalletId,
          otherWalletNameAr: element.otherWalletNameAr,
          otherWalletNameEn: element.otherWalletNameEn,
          profilePicture: element.profilePicture,
          mobile: element.mobile,
        })),
      },
    };
  }

  getListReq(req) {
    return req;
  }

  getListRes(res) {
    const key = Object.keys(res)[0];
    return res[key].map((list) => ({
      label: list.label,
      value: list.id,
    }));
  }

  getConsumerOccupationReq(req) {
    return req;
  }

  getConsumerOccupationRes(res) {
    return res;
  }

  getWeatherReq(req) {
    return {
      // appid: Env.OPEN_WEATHER_KEY,
      q: req.city,
      lang: req.lang,
      units: req.units,
    };
  }

  getWeatherRes(res) {
    return res;
  }

  applicationVersionValidationReq(req: ApplicationVersionValidationReqType): * {
    return {
      appOS: req.appOS,
      version: req.version,
    };
  }

  applicationVersionValidationRes(res): * {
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
      body: {
        forceUpdate: body.forceUpdate,
        latestVersion: body.latestVersion,
      },
    };
  }

  getConsumersChatProfilesReq(req: any): GetConsumersChatProfilesReqType {
    return {
      idList: req.idList,
    };
  }

  getConsumersChatProfilesRes(res: any): GetConsumersChatProfilesResType {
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
      body: {
        getConsumersChatprofilesAPIResponse:
          body.getConsumersChatprofilesAPIResponse.map((element) => ({
            arabicName: element.arabicName,
            englishName: element.englishName,
            id: element.id,
            logoUrl: element.logoUrl,
            mobile: element.mobile,
            preferedLanguage: element.preferedLanguage,
          })),
      },
    };
  }

  sendChatNotificationReq(req: any): SendChatNotificationReqType {
    return {
      senderPartyId: req.senderPartyId,
      receiverPartyId: req.receiverPartyId,
      senderMobile: req.senderMobile,
      receiverMobile: req.receiverMobile,
      senderName: req.senderName,
      receiverName: req.receiverName,
      messageHeaderEnglish: req.messageHeaderEnglish,
      messageHeaderArabic: req.messageHeaderArabic,
      messageContent: req.messageContent,
      numberOfMessages: req.numberOfMessages,
    };
  }

  sendChatNotificationRes(res: any): SendChatNotificationReqType {
    return {};
  }

  getAppURLRes(res: any) {
    return {
      appLink: res[0]?.englishName
        ? res[0]?.englishName
        : 'https://apps.apple.com/sa/app/urpay/id1585778338',
    };
  }

  getSplashScreenRes(res: any): GetSplashScreenResType {
    return {
      splashScreenImage: res.splashScreenImage,
    };
  }

  getRatingFNReq(req) {
    return {
      channelId: '5feaedba1a99270017921e92',
    };
  }

  getRatingFNRes(res) {
    if (!res?.length) {
      return [];
    }
    return res.map((x) => ({functionId: x.functionID, duration: x.duration}));
  }

  deleteProfileImageRes(res) {
    return {};
  }

  deleteProfileImageReq(req) {
    return {name: req.name};
  }

  getLOVsReq(req: GetLOVsReqType) {
    return {
      listID: req.listID,
      _limit: req._limit,
    };
  }

  getLOVsRes(res) {
    return res;
  }
}

export default GeneralMapping;
