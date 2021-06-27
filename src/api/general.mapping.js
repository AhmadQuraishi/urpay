// @flow

import {Util} from '../util';
import type {
  ConfirmAbsherConsumerVerificationReqType,
  ConsumerOnBoardingReqType,
  ConsumerOnBoardingResType,
  ConsumerPreLoginReqType,
  ConsumerPreLoginResType,
  ConsumerRegisterDeviceReqType,
  ConsumerRegisterDeviceResType,
  ExecuteYakeenConsumerVerificationReqType,
  ExecuteYakeenConsumerVerificationResType,
  GenerateOTPReqType,
  GenerateOTPResType,
  InitiateAbsherConsumerVerificationReqType,
  InitiateAbsherConsumerVerificationResType,
  InitiateARBConsumerVerificationReqType,
  InitiateARBConsumerVerificationResType,
  LoginReqType,
  LoginResType,
  RefreshSessionResType,
  ResendOTPReqType,
  ResendOTPResType,
  UpdateKYCReqType,
  ValidateOTPReqType,
  ValidateOTPResType,
  ConsumerFrequentContactsDetailsInquirReqType,
  ConsumerFrequentContactsDetailsInquirResType,
} from './authentication.types';
import type {
  APIResponseHeaderType,
  APIResponseStructureType,
  APIResponseType,
} from '../util/types';
import type {AddToApplePayReqType, LOVReqType} from './general.types';
import type {AmendMoneygramReqType} from './moneygram.types';
import Env from '../../env';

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
    res: *,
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

  getPromotionsListReq(req) {
    return req;
  }

  getPromotionsListRes(res) {
    return res.map((elm) => ({
      text_2: elm.bannerText.body[0].en,
      text_1: elm.bannerText.title[0].en,
      text_1_color: elm.TitleColor,
      text_2_color: elm.bodyColor,
      img: Env.strapi_url + elm.cover[0].url,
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
    req: ConsumerFrequentContactsDetailsInquirReqType,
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
    console.log(body.contacts[2]);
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
          mobile:element.mobile
        })),
      },
    };
  }
}

export default GeneralMapping;
