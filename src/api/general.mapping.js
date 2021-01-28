// @flow

import {Util} from '../util';
import type {
    ConfirmAbsherConsumerVerificationReqType,
    ConsumerOnBoardingReqType,
    ConsumerOnBoardingResType,
    ConsumerPreLoginReqType,
    ConsumerPreLoginResType, ConsumerRegisterDeviceReqType, ConsumerRegisterDeviceResType,
    ExecuteYakeenConsumerVerificationReqType,
    ExecuteYakeenConsumerVerificationResType,
    GenerateOTPReqType,
    GenerateOTPResType, InitiateAbsherConsumerVerificationReqType,
    InitiateAbsherConsumerVerificationResType, InitiateARBConsumerVerificationReqType,
    InitiateARBConsumerVerificationResType,
    LoginReqType,
    LoginResType, RefreshSessionResType,
    ResendOTPReqType,
    ResendOTPResType,
    UpdateKYCReqType,
    ValidateOTPReqType,
    ValidateOTPResType,
} from './authentication.types';
import type {APIResponseHeaderType, APIResponseStructureType, APIResponseType} from '../util/types';

class GeneralMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }

    getPromotionsListReq(req) {
        return req;
    }

    getPromotionsListRes(res) {
        console.log('YYYY');
        return res.map(elm => ({
            text_2: elm.bannerText.body[0].en,
            text_1: elm.bannerText.title[0].en,
            text_1_color: elm.TitleColor,
            text_2_color: elm.bodyColor,
            img: 'http://176.98.33.78/content' + elm.cover[0].url,
        }));
    }

    updateProfileImgReq(req) {
        return req;
    }

    updateProfileImgRes(res) {
        return res;
    }

}

export default GeneralMapping;
