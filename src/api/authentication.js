// @flow
import AuthenticationMapping from './authentication.mapping';
import type {
    ConfirmAbsherConsumerVerificationReqType,
    ConfirmARBConsumerVerificationReqType,
    ConsumerOnBoardingReqType,
    ConsumerPreLoginReqType,
    ConsumerPreLoginResType,
    ConsumerRegisterDeviceReqType,
    ExecuteYakeenConsumerVerificationReqType,
    GenerateOTPReqType,
    InitiateAbsherConsumerVerificationReqType,
    InitiateARBConsumerVerificationReqType,
    LoginReqType,
    LoginResType,
    ResendOTPReqType,
    UpdateKYCReqType,
    ValidateOTPReqType,
    PasswordResetAuthorizationResType,
    PasswordResetAuthorizationReqType,
    PasswordResetRulesInquiryReqType,
    PasswordResetRulesInquiryResType,
    ChangeConsumerPasscodeResType,
    ChangeConsumerPasscodeReqType,
    GetDevicesListReqType,
    RemoveDeviceReqType,
    ConsumerPrivilegeReqType,
    InitiateAbsherChangeMobileVerificationReqType,
    ConfirmAbsherChangeMobileVerificationReqType,
    ExecuteARBChangeMobileVerificationReqType, ValidateMobileChangeReqType, ChangeMobileNumberReqType,
} from './authentication.types';
import type {APIHeaderType} from '../util/types';
import type {APIConstantsInterface} from './_constants.types';


class Authentication extends AuthenticationMapping {
    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }

    async login(req: LoginReqType): any {
        const FUNCTION_URL = 'v1/authentication/consumers/login';

        const requestData = this.loginMappingReq(req);
        const msgRqHdr: APIHeaderType = {otpToken: req.otpToken};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.AUTH,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.loginMappingRes(response));
        } catch (e) {
            return Promise.reject(e);
        }

    }

    async consumerOnBoarding(req: ConsumerOnBoardingReqType): any {
        const FUNCTION_URL = 'v1/consumers/registration';

        const requestData = this.consumerOnBoardingReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.consumerOnBoardingRes(response));
        } catch (e) {
            return Promise.reject(e);
        }

    }

    async preLogin(req: ConsumerPreLoginReqType): any {
        const FUNCTION_URL = 'v1/authentication/consumers/pre-login';

        const requestData = this.consumerPreLoginReq(req);
        const msgRqHdr: APIHeaderType = {};

        // return Promise.resolve({
        //     withError: false,
        //     body: {
        //         isRegistered: true
        //
        //     }
        // })
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.consumerPreLoginRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async initiateAbsherConsumerVerification(req: InitiateAbsherConsumerVerificationReqType): any {
        const FUNCTION_URL = `v1/consumers/id-verification/absher/initiate`;

        const requestData = this.initiateAbsherConsumerVerificationReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.AUTH,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.initiateAbsherConsumerVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async confirmAbsherConsumerVerification(req: ConfirmAbsherConsumerVerificationReqType): any {
        const FUNCTION_URL = `v1/consumers/id-verification/absher/confirm`;

        const requestData = this.confirmAbsherConsumerVerificationReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.AUTH,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.confirmAbsherConsumerVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async initiateARBConsumerVerification(req: InitiateARBConsumerVerificationReqType): any {
        const FUNCTION_URL = `v1/consumers/id-verification/arb`;

        const requestData = this.initiateARBConsumerVerificationReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.AUTH,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.initiateARBConsumerVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async confirmARBConsumerVerification(req: ConfirmARBConsumerVerificationReqType): any {
        const FUNCTION_URL = `v1/consumers/id-verification/rajhi/confirm`;

        const requestData = this.confirmARBConsumerVerificationReq(req);
        const msgRqHdr: APIHeaderType = {otpToken: req.otpReference};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.AUTH,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.confirmARBConsumerVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async executeYakeenConsumerVerification(req: ExecuteYakeenConsumerVerificationReqType): any {
        const FUNCTION_URL = `v1/consumers/id-verification/yakeen`;

        const requestData = this.executeYakeenConsumerVerificationReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.AUTH,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.executeYakeenConsumerVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async updateKYC(req: UpdateKYCReqType): any {
        const FUNCTION_URL = `v1/consumers/${req.consumerId}/kyc`;

        const requestData = this.updateKYCReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('put', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.AUTH,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.updateKYCRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async generateOTP(req: GenerateOTPReqType): any {
        const FUNCTION_URL = `v1/otp/generate`;

        const requestData = this.generateOTPReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.OTP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.generateOTPRes(response));
        } catch (e) {
            console.log(JSON.stringify(e));
            return Promise.reject(e);
        }
    }

    async resendOTP(req: ResendOTPReqType): any {
        const FUNCTION_URL = `v1/otp/resend`;

        const requestData = this.resendOTPReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.OTP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.resendOTPRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async validateOTP(req: ValidateOTPReqType): any {
        const FUNCTION_URL = `v1/otp/verify`;

        const requestData = this.validateOTPReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.OTP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.validateOTPRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async consumerRegisterDevice(req: ConsumerRegisterDeviceReqType): any {
        const FUNCTION_URL = `v1/devices/register`;

        const requestData = this.consumerRegisterDeviceReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.OTP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.consumerRegisterDeviceRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async refreshSessionToken(): any {
        const FUNCTION_URL = `v1/tokens/refresh-session-token`;

        const requestData = {};
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.AUTH,
            }, {}, msgRqHdr);
            return Promise.resolve(this.consumerRegisterDeviceRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async passwordResetAuthorization(req: PasswordResetAuthorizationReqType): any {

        const FUNCTION_URL = `v1/consumers/password/reset/authorization`;
        let requestData = this.passwordResetAuthorizationReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            requestData = {...requestData, action: 'reset'};
            console.log('here is requestData', requestData);
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.passwordResetAuthorizationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async passwordResetRulesInquiry(req: PasswordResetRulesInquiryReqType): any {
        const FUNCTION_URL = `v1/consumers/password/reset/rules`;
        let requestData = this.passwordResetRulesInquiryReq(req);
        console.log('your params', requestData);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.passwordResetRulesInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async changeConsumerPasscode(req: ChangeConsumerPasscodeReqType): any {
        const FUNCTION_URL = `v1/authentication/consumers/passcode`;
        let requestData = this.changeConsumerPasscodeReq(req);
        requestData = {...requestData};
        const msgRqHdr: APIHeaderType = {};
        try {
            console.log('almost there ', requestData);
            const response = await this.CallAPI('put', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.changeConsumerPasscodeRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getDevicesList(req: GetDevicesListReqType): any {
        const FUNCTION_URL = `v1/users/devices`;
        let requestData = this.getDevicesListReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getDevicesListRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async removeDevice(req: RemoveDeviceReqType): any {
        const FUNCTION_URL = `v1/devices/${req.deviceId}/remove`;
        let requestData = this.removeDeviceReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('delete', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.removeDeviceRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async consumerPrivilege(req: ConsumerPrivilegeReqType): any {
        console.log('Inside the mapping');
        const FUNCTION_URL = `v1/consumers/privilage-request`;
        let requestData = this.consumerPrivilegeReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            console.log('Inside the mapping _________22_________');

            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);

            return Promise.resolve(this.consumerPrivilegeRes(response));

        } catch (e) {
            return Promise.reject(e);
        }
    }

    async initiateAbsherChangeMobile(req: InitiateAbsherChangeMobileVerificationReqType): any {
        const FUNCTION_URL = `v1/consumers/mobile-change-verification/absher/initiate`;
        let requestData = this.initiateAbsherChangeMobileVerificationReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.initiateAbsherChangeMobileVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async confirmAbsherChangeMobile(req: ConfirmAbsherChangeMobileVerificationReqType): any {
        const FUNCTION_URL = `v1/consumers/mobile-change-verification/absher/confirm`;
        let requestData = this.confirmAbsherChangeMobileVerificationReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.confirmAbsherChangeMobileVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async executeARBChangeMobile(req: ExecuteARBChangeMobileVerificationReqType): any {
        const FUNCTION_URL = `v1/consumers/mobile-verification/arb`;
        let requestData = this.executeARBChangeMobileVerificationReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.executeARBChangeMobileVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async validateMobileChange(req: ValidateMobileChangeReqType): any {
        const FUNCTION_URL = `v1/consumers/mobile/change-validate`;
        let requestData = this.validateMobileChangeReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.validateMobileChangeRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async changeMobile(req: ChangeMobileNumberReqType): any {
        const FUNCTION_URL = `v1/consumers/mobile`;
        let requestData = this.changeMobileReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('put', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.changeMobileRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}

export default Authentication;

