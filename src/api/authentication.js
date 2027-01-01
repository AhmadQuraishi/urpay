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
  ExecuteARBChangeMobileVerificationReqType,
  ValidateMobileChangeReqType,
  ChangeMobileNumberReqType,
  UpdateConsumerMobileNumberReqType,
  UpdateConsumerMobileNumberResType,
  PartyIdsByMobileResType,
  PartyIdsByMobileReqType,
  initiateNafathReqType,
  confirmNafathReqType,
  InitiateNafathConsumerVerificationReqType,
  AcceptNewTermsAfterLoginReqType,
  AcceptNewTermsBeforeLoginReqType,
  ConsumerAgeValidateReqType,
  InitiateNafathConsumerVerificationResType,
  ReactivateDormantAccountRes,
} from './authentication.types';
import type {APIHeaderType} from '../util/types';
import type {APIConstantsInterface} from './_constants.types';
import {Util} from 'urpay/utils';
import API from './index';
import type {CallAPITypes} from 'urpay/types';
import type {ResponseWrapper} from '../types/utils/index.ts';
import type {APIResponseT} from './index.types.ts';

class Authentication extends AuthenticationMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async login(req: LoginReqType): any {
    const FUNCTION_URL = 'v1/authentication/consumers/login';

    const requestData = this.loginMappingReq(req);

    const notifiactionFlag =
      await Util.Functions.CheckNotificationPermission(false);

    const msgRqHdr: APIHeaderType = {
      otpToken: req.otpToken,
      notificationEnabled: notifiactionFlag?.enabled,
    };

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        requestData,
        msgRqHdr
      );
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
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.consumerOnBoardingRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async preLogin(
    req: ConsumerPreLoginReqType
  ): Promise<ResponseWrapper<ConsumerPreLoginResType | null>> {
    if (!req.poiNum || !req.mobile) {
      return Promise.reject({errorCode: 'MISSING_REQUIRED_FIELDS'});
    }
    const FUNCTION_URL = 'v1/authentication/consumers/pre-login';

    const requestData = this.consumerPreLoginReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.consumerPreLoginRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async initiateAbsherConsumerVerification(
    req: InitiateAbsherConsumerVerificationReqType
  ): any {
    const FUNCTION_URL = 'v1/consumers/id-verification/absher/initiate';

    const requestData = this.initiateAbsherConsumerVerificationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(
        this.initiateAbsherConsumerVerificationRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async initiateNafathConsumerVerification(
    req: InitiateNafathConsumerVerificationReqType
  ): Promise<
    ResponseWrapper<InitiateNafathConsumerVerificationResType | null>,
  > {
    const FUNCTION_URL = 'v1/consumers/id-verification/nafath-app/initiate';
    const requestData = this.initiateNafathConsumerVerificationReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(
        this.initiateNafathConsumerVerificationRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async confirmAbsherConsumerVerification(
    req: ConfirmAbsherConsumerVerificationReqType
  ): any {
    const FUNCTION_URL = '/id-verification/absher/confirm';
    const requestData = this.confirmAbsherConsumerVerificationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(
        this.confirmAbsherConsumerVerificationRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async initiateARBConsumerVerification(
    req: InitiateARBConsumerVerificationReqType
  ): any {
    const FUNCTION_URL = 'v1/consumers/id-verification/arb';

    const requestData = this.initiateARBConsumerVerificationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.initiateARBConsumerVerificationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async confirmARBConsumerVerification(
    req: ConfirmARBConsumerVerificationReqType
  ): any {
    const FUNCTION_URL = 'v1/consumers/id-verification/rajhi/confirm';

    const requestData = this.confirmARBConsumerVerificationReq(req);
    const msgRqHdr: APIHeaderType = {otpToken: req.otpReference};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.confirmARBConsumerVerificationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeYakeenConsumerVerification(
    req: ExecuteYakeenConsumerVerificationReqType
  ): any {
    const FUNCTION_URL = 'v1/consumers/id-verification/yakeen';

    const requestData = this.executeYakeenConsumerVerificationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(
        this.executeYakeenConsumerVerificationRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateKYC(req: UpdateKYCReqType): any {
    const FUNCTION_URL = `v1/consumers/${req.consumerId}/kyc`;

    const requestData = this.updateKYCReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateKYCRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async reactivateDormantAccount(
    req: UpdateKYCReqType
  ): APIResponseT<ReactivateDormantAccountRes> {
    const FUNCTION_URL = `v1/consumers/dormant-account/reactivation`;

    const requestData = this.reactivateDormantAccountReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.reactivateDormantAccountRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async generateOTP(req: GenerateOTPReqType): any {
    const FUNCTION_URL = 'v1/otp/generate';

    const requestData = this.generateOTPReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.OTP,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.generateOTPRes(response));
    } catch (e) {
      console.error('generateOTPReq', e);
      return Promise.reject(e);
    }
  }

  async resendOTP(req: ResendOTPReqType): any {
    const FUNCTION_URL = 'v1/otp/resend';

    const requestData = this.resendOTPReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.OTP,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.resendOTPRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateOTP(req: ValidateOTPReqType): any {
    const FUNCTION_URL = 'v1/otp/verify';

    const requestData = this.validateOTPReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.OTP,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateOTPRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async consumerRegisterDevice(req: ConsumerRegisterDeviceReqType): any {
    const FUNCTION_URL = 'v1/devices/register';

    const requestData = this.consumerRegisterDeviceReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.OTP,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.consumerRegisterDeviceRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async refreshSessionToken(): any {
    const FUNCTION_URL = 'v1/tokens/refresh-session-token';

    const requestData = {};
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        {},
        msgRqHdr
      );
      return Promise.resolve(this.consumerRegisterDeviceRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async passwordResetAuthorization(
    req: PasswordResetAuthorizationReqType
  ): any {
    const FUNCTION_URL = 'v1/consumers/password/reset/authorization';
    let requestData = this.passwordResetAuthorizationReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      requestData = {...requestData, action: req.action || 'reset'};
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.passwordResetAuthorizationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async passwordResetRulesInquiry(req: PasswordResetRulesInquiryReqType): any {
    const FUNCTION_URL = 'v1/consumers/password/reset/rules';
    let requestData = this.passwordResetRulesInquiryReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.passwordResetRulesInquiryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async changeConsumerPasscode(req: ChangeConsumerPasscodeReqType): any {
    const FUNCTION_URL = 'v1/authentication/consumers/passcode';
    let requestData = this.changeConsumerPasscodeReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.changeConsumerPasscodeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDevicesList(req: GetDevicesListReqType): any {
    const FUNCTION_URL = 'v1/users/devices';
    let requestData = this.getDevicesListReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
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
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      API.reset();
      return Promise.resolve(this.removeDeviceRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async consumerPrivilege(req: ConsumerPrivilegeReqType): any {
    const FUNCTION_URL = 'v1/consumers/privilage-request';
    let requestData = this.consumerPrivilegeReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );

      return Promise.resolve(this.consumerPrivilegeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async initiateAbsherChangeMobile(
    req: InitiateAbsherChangeMobileVerificationReqType
  ): any {
    const FUNCTION_URL =
      'v1/consumers/mobile-change-verification/absher/initiate';
    let requestData = this.initiateAbsherChangeMobileVerificationReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(
        this.initiateAbsherChangeMobileVerificationRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async confirmAbsherChangeMobile(
    req: ConfirmAbsherChangeMobileVerificationReqType
  ): any {
    const FUNCTION_URL =
      'v1/consumers/mobile-change-verification/absher/confirm';
    let requestData = this.confirmAbsherChangeMobileVerificationReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(
        this.confirmAbsherChangeMobileVerificationRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeARBChangeMobile(
    req: ExecuteARBChangeMobileVerificationReqType
  ): any {
    const FUNCTION_URL = 'v1/consumers/mobile-verification/arb';
    let requestData = this.executeARBChangeMobileVerificationReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(
        this.executeARBChangeMobileVerificationRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateMobileChange(req: ValidateMobileChangeReqType): any {
    const FUNCTION_URL = 'v1/consumers/mobile/change-validate';
    let requestData = this.validateMobileChangeReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateMobileChangeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async changeMobile(req: ChangeMobileNumberReqType): any {
    const FUNCTION_URL = 'v1/consumers/mobile';
    let requestData = this.changeMobileReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.changeMobileRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPartnerToken(req: getPartnerTokenReqType): any {
    const FUNCTION_URL = 'v1/partner/tokens';
    const requestData = this.getPartnerTokenReq(req);
    const msgRqHdr: APIHeaderType = {strapiToken: null};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getPartnerTokenRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async partyIdsByMobile(req: PartyIdsByMobileReqType): any {
    const FUNCTION_URL = `v1/splitexpenses/mobiles/${req.mobileNumber}`;
    const requestData = this.partyIdsByMobileReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        {},
        msgRqHdr,
        requestData
      );

      return Promise.resolve(this.partyIdsByMobileRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async initiateNafath(req: initiateNafathReqType): any {
    const FUNCTION_URL = 'v1/consumers/id-verification/iam/initiate';
    const requestData = this.initiateNafathReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.initiateNafathRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async confirmNafath(req: confirmNafathReqType): any {
    const FUNCTION_URL = 'v1/consumers/id-verification/iam/confirm';
    const requestData = this.confirmNafathReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.confirmNafathRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async consumerUntrustedDeviceMobileChange(
    req: ConsumerRegisterDeviceReqType
  ): any {
    const FUNCTION_URL = 'v1/consumers/untrusted-device/mobile/change';

    const requestData = this.consumerUntrustedDeviceReq(req);
    const notifiactionFlag =
      await Util.Functions.CheckNotificationPermission(false);
    const msgRqHdr: APIHeaderType = {
      notificationEnabled: notifiactionFlag?.enabled,
    };

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.consumerUntrustedDeviceRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getProspectKyc(req: getProspectsKYCReqType): any {
    const FUNCTION_URL = `v1/prospect-registration/prospects/poiNumber/${req?.poiNumber}/poiType/${req?.poiType}/kyc`;
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        {},
        msgRqHdr
      );
      return Promise.resolve(this.getProspectsKYCRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async acceptNewTermsAfterLogin(req: AcceptNewTermsAfterLoginReqType): any {
    const FUNCTION_URL = 'v1/consumers/new-terms/accept/after-login';

    const requestData = this.acceptNewTermsAfterLoginReq(req);

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        {}
      );
      return Promise.resolve(this.acceptNewTermsLoginRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async acceptNewTermsBeforeLogin(req: AcceptNewTermsBeforeLoginReqType): any {
    const FUNCTION_URL = 'v1/consumers/new-terms/accept/before-login';

    const requestData = this.acceptNewTermsBeforeLoginReq(req);

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        {}
      );
      return Promise.resolve(this.acceptNewTermsLoginRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async consumerAgeValidate(req: ConsumerAgeValidateReqType): any {
    const FUNCTION_URL = 'v1/consumers/age/validate';

    const requestData = this.consumerAgeValidateReq(req);

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        {}
      );
      return Promise.resolve(this.consumerAgeValidateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Authentication;
