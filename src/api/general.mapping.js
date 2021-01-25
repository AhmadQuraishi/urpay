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

    ConsumerContactsFilterReq(req: ConsumerContactsFilterReqType) {
        return ({
            mobileContacts: req.mobileContacts,
        });
    }

    ConsumerContactsFilterRes(res: *): { body: ConsumerContactsFilterResType } & APIResponseType {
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
            withError: false,
            body: {
                activeMobileContacts: body.activeMobileContacts,
            },
        });
    }

    getPromotionsListReq(req) {
        return req;
    }

    getPromotionsListRes(res) {
        return res.map(elm => ({
            text_2: elm.bannerText.body[0].en,
            text_1: elm.bannerText.title[0].en,
            img: 'http://176.98.33.78/content' + element.cover[0].url,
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
