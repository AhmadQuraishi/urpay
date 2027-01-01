// @flow

import {Util} from 'urpay/utils';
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
  PasswordResetAuthorizationReqType,
  PasswordResetAuthorizationResType,
  PasswordResetRulesInquiryReqType,
  PasswordResetRulesInquiryResType,
  ChangeConsumerPasscodeReqType,
  ChangeConsumerPasscodeResType,
  GetDevicesListReqType,
  RemoveDeviceReqType,
  ConsumerPrivilegeReqType,
  InitiateAbsherChangeMobileVerificationReqType,
  ConfirmAbsherChangeMobileVerificationReqType,
  ExecuteARBChangeMobileVerificationReqType,
  ValidateMobileChangeReqType,
  ChangeMobileNumberReqType,
  ConsumerPrivilegeResType,
  UpdateConsumerMobileNumberReqType,
  UpdateConsumerMobileNumberResType,
  PartyIdsByMobileResType,
  PartyIdsByMobileReqlType,
  initiateNafathReqType,
  initiateNafathResType,
  confirmNafathResType,
  InitiateNafathConsumerVerificationResType,
  getProspectsKYCReqType,
  AcceptNewTermsAfterLoginReqType,
  AcceptNewTermsBeforeLoginReqType,
  ConsumerAgeValidateReqType,
  ReactivateDormantAccountRes,
} from './authentication.types';
import type {
  APIResponseHeaderType,
  APIResponseStructureType,
  APIResponseType,
} from '../util/types';
import {confirmNafathReqType} from './authentication.types';
import type {ResponseWrapper} from '../types/utils/index.ts';
import moment from 'moment';
import type {
  APIResponseT,
  ErrorResponseT,
  SuccessResponseT,
} from './index.types.ts';

class AuthenticationMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  async loginMappingReq(req: LoginReqType): any {
    const passcode = await Util.Functions.RSAEncryption(req.passCode);
    return {
      passCode: passcode,
      firstLoginFlg: req.firstLoginFlag,
    };
  }
  dateFormat = (date) => date && moment(date).locale('en').format('YYYY-MM-DD');
  loginMappingRes(res: APIResponseStructureType): any {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        consumerId: body.consumerId,
        userId: body.userId,
        consumerName: body.consumerName,
        consumerStatus: body.consumerStatus,
        isEDDSurveyRequired: body?.consumerDetailsRules?.isEDDSurveyRequired,
        mobileNumber: body.mobileNumber,
        wallets: body.wallets.map((wallet) => ({
          id: wallet.walletNumber,
          type: wallet.walletType,
          tier: wallet.walletTier,
        })),
        kycStatus: body.kycStatus,
        kycDate: body.kycDate,
        idValidationStatus: body.IdValidationStatus,
        isIdValidated: body.isIdValidated,
        idExpiryStatus: body.IdExpiryStatus,
        refreshSecurityToken: httpHeader.refreshSecurityToken
          ? httpHeader.refreshSecurityToken
          : '',
        securityToken: httpHeader.securityToken ? httpHeader.securityToken : '',
        principleId: httpHeader.principleId,
        principleType: httpHeader.principleType,
        sessionId: httpHeader.sessionId,
        pendingTermsAndConditionVersion:
          body.pendingTermsAndConditionVersion || null,
        nationality: body?.nationality,
        dateOfBirth: this.dateFormat(body?.dateOfBirth),
        dateOfBirthHijri: this.dateFormat(body?.dateOfBirthHijri),
        unverifiedDateOfBirth: this.dateFormat(body?.unverifiedDateOfBirth),
        unverifiedDateOfBirthHijri: this.dateFormat(
          body?.unverifiedDateOfBirthHijri
        ),
      },
    };
  }

  consumerPreLoginReq(req: ConsumerPreLoginReqType): * {
    return {
      poi: {
        poiNumber: req.poiNum,
        poiType: Util.Functions.GetIDType(req.poiNum),
      },
      mobileNumber: req.mobile,
      nafathRequestId: req.nafathRequestId,
    };
  }

  consumerPreLoginRes(
    res: APIResponseStructureType
  ): ResponseWrapper<ConsumerPreLoginResType | null> {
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
        isRegistered: body.isRegistered === true && body?.hasUser === true,
        isMobileChanged: body.isMobileChanged,
        forceResetPasscode: body.forceResetPasscode,
        isBlocked: body.isBlocked,
        hasUser: body?.hasUser,
        url: res.url,
        nafathRequestStatus: body.nafathRequestStatus,
        nafathRequestErrorCode: body.nafathRequestErrorCode,
      },
    };
  }

  async consumerOnBoardingReq(req: ConsumerOnBoardingReqType) {
    const passcode = await Util.Functions.RSAEncryption(req.passCode);
    const data: Record<string, mixed> = {
      poi: {
        poiNumber: req.poiNum,
        poiType: Util.Functions.GetIDType(req.poiNum),
      },
      mobileNumber: req.mobileNumber,
      passCode: passcode,
      otpReference: req.OTPRefrence,
      referrerCustomerId: req.referrerCustomerId,
      unverifiedDateOfBirth: req.unverifiedDateOfBirth,
      unverifiedDateOfBirthHijri: req.unverifiedDateOfBirthHijri,
    };
    if (req.refererCode) {
      data.refererCode = req.refererCode;
    }
    return data;
  }

  //todo check with BE what are the expected walletTiers
  consumerOnBoardingRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: ConsumerOnBoardingResType} {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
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
        consumerId: body.consumerId,
        walletNum: body.walletNumber,
        walletTier: body.walletTier,
        deviceToken: httpHeader.deviceToken,
        securityToken: httpHeader.securityToken,
        bypassIdValidation: body.bypassIdValidation,
        bypassKYC: body.bypassKYC,
      },
    };
  }

  initiateAbsherConsumerVerificationReq(
    req: InitiateAbsherConsumerVerificationReqType
  ) {
    return {
      consumerId: req.consumerId,
    };
  }

  initiateAbsherConsumerVerificationRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: InitiateAbsherConsumerVerificationResType} {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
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
        otpReference: body.otpReference,
        otpEcho: body.otpEcho,
        otpToken: httpHeader.otpToken,
      },
    };
  }

  confirmAbsherConsumerVerificationReq(
    req: ConfirmAbsherConsumerVerificationReqType
  ): * {
    return {
      consumerId: req.consumerId,
      otpReference: req.otpReference,
      otpEcho: req.otpEcho,
      otpValue: req.otpValue,
    };
  }

  initiateNafathConsumerVerificationReq(
    req: InitiateAbsherConsumerVerificationReqType
  ) {
    return {
      purpose: req.purpose,
    };
  }

  initiateNafathConsumerVerificationRes(
    res: APIResponseStructureType
  ): ResponseWrapper<InitiateNafathConsumerVerificationResType | null> {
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
        transId: body.transId,
        random: body.random,
        nafathRequestId: header.requestId,
      },
    };
  }
  initiateARBConsumerVerificationReq(
    req: InitiateARBConsumerVerificationReqType
  ): * {
    return {
      consumerId: req.consumerId,
    };
  }

  initiateARBConsumerVerificationRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: InitiateARBConsumerVerificationResType} {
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
        isVerified: body.status === '001',
      },
    };
  }

  //todo check with BE what are the expected Statuses
  confirmAbsherConsumerVerificationRes(
    res: APIResponseStructureType
  ): APIResponseType {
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
      body: body.status,
    };
  }

  confirmARBConsumerVerificationReq(
    req: ConfirmAbsherConsumerVerificationReqType
  ): * {
    return {
      consumerId: req.consumerId,
      otpReference: req.otpReference,
      otpEcho: req.otpEcho,
      otpValue: req.otpValue,
    };
  }

  //todo check with BE what are the expected Statuses
  confirmARBConsumerVerificationRes(
    res: APIResponseStructureType
  ): APIResponseType {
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
      body: body.status,
    };
  }

  executeYakeenConsumerVerificationReq(
    req: ExecuteYakeenConsumerVerificationReqType
  ) {
    return {
      consumerId: req.consumerId,
      dateOfBirth: req.dateOfBirth,
      idExpiryDate: req.idExpiryDate,
    };
  }

  //todo what are the expected statuses - check with BE
  executeYakeenConsumerVerificationRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: ExecuteYakeenConsumerVerificationResType} {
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
      body: body.status,
    };
  }

  updateKYCReq(req: UpdateKYCReqType) {
    return {
      basicIncomeSource: req.basicIncomeSource?.toString(),
      email: req.email,
      employer: req.employer ? req.employer : undefined,
      employmentStatus: req.employmentStatus?.toString(),
      incomeRange: req.incomeRange?.toString(),
      jobCategory: req.jobCategory ? req.jobCategory?.toString() : undefined,
      jobTitle: req.jobTitle,
      isPoliticallyRelated: req.isPoliticallyRelated,
    };
  }

  reactivateDormantAccountReq(req: UpdateKYCReqType) {
    const requestData = {
      basicIncomeSource: req.basicIncomeSource?.toString(),
      employmentStatus: req.employmentStatus?.toString(),
      incomeRange: req.incomeRange?.toString(),
    };

    // Add optional fields only if they exist
    if (req.additionalIncomeSource) {
      requestData.additionalIncomeSource = req.additionalIncomeSource;
    }
    if (req.email) {
      requestData.email = req.email;
    }
    if (req.employer) {
      requestData.employer = req.employer;
    }
    if (req.isPoliticallyRelated !== undefined) {
      requestData.isPoliticallyRelated = req.isPoliticallyRelated;
    }
    if (req.jobCategory) {
      requestData.jobCategory = req.jobCategory;
    }

    return requestData;
  }

  //todo check the consumer status.
  updateKYCRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: string} {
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
      body: body.consumerStatus,
    };
  }

  reactivateDormantAccountRes(
    res: APIResponseStructureType
  ): SuccessResponseT<ReactivateDormantAccountRes> | ErrorResponseT {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      // strictly ErrorResponseT
      return {
        withError: true,
        errorCode: validate,
      };
    }

    // strictly SuccessResponseT - Updated to match new API response structure
    return {
      withError: false,
      body: {
        reverseTransferDormantWalletsAccountStatus:
          body?.reverseTransferDormantWalletsAccountStatus,
      },
      http_header: header,
    };
  }

  generateOTPReq(req: GenerateOTPReqType) {
    let OTPReqObj = {
      mobileNumber: req.mobileNumber,
      purpose: req.purpose,
    };
    if (req.params) {
      OTPReqObj.parameters = {...req.params};
    }
    if (req.poiNumber) {
      OTPReqObj.poi = {
        poiNumber: req.poiNumber,
        poiType: Util.Functions.GetIDType(req.poiNumber),
      };
    }

    return OTPReqObj;
  }

  generateOTPRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: GenerateOTPResType} {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        OTPReference: body.otpReference,
        OTPToken: httpHeader.otpToken,
      },
    };
  }

  resendOTPReq(req: ResendOTPReqType) {
    return {
      mobileNumber: req.mobileNumber,
      otpReference: req.otpRef,
      parameters: {...req.params},
      purpose: req.purpose,
    };
  }

  resendOTPRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: ResendOTPResType} {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        reference: body.otpReference,
        OTPToken: httpHeader.otpToken,
      },
    };
  }

  validateOTPReq(req: ValidateOTPReqType) {
    return {
      mobileNumber: req.mobileNumber,
      otp: req.otp,
      otpReference: req.otpRef,
      parameters: {...req.params},
      purpose: req.purpose,
    };
  }

  validateOTPRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: ValidateOTPResType} {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        otpToken: httpHeader.otpToken,
      },
      header: header,
    };
  }

  async consumerRegisterDeviceReq(req: ConsumerRegisterDeviceReqType): any {
    const passcode = await Util.Functions.RSAEncryption(req.passcode);
    return {
      poi: {
        poiNumber: Util.Functions.GetValue(req.poiNum),
        poiType: req.poiNum ? Util.Functions.GetIDType(req.poiNum) : '',
      },
      mobileNumber: Util.Functions.GetValue(req.mobile),
      passCode: passcode,
    };
  }

  consumerRegisterDeviceRes(
    res
  ): {body: ConsumerRegisterDeviceResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        deviceToken: httpHeader.deviceToken,
        refreshDeviceToken: httpHeader.refreshDeviceToken,
      },
    };
  }

  //todo handle session timeout
  refreshSessionToken(
    res: *
  ): {body: RefreshSessionResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
      body: {},
    };
  }

  passwordResetAuthorizationReq(req: PasswordResetAuthorizationReqType) {
    return {
      mobileNumber: req.mobileNumber,

      // poi: {
      //   poiNumber: req.poiNumber,
      //   poiType: Util.Functions.GetIDType(req.poiNumber),
      // },

      validationFields: req.validationFields,
    };
  }

  passwordResetAuthorizationRes(
    res: *
  ): {body: PasswordResetAuthorizationResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        OTPToken: httpHeader.otpToken,
      },
    };
  }

  passwordResetRulesInquiryReq(req: PasswordResetRulesInquiryReqType) {
    if (req.isLogedIn) {
      return {
        mobileNumber: req.mobileNumber,
        'poi.number': req['poi.number'],
        'poi.type': Util.Functions.GetIDType(req['poi.number']),
      };
    }
    return {
      mobileNumber: req.mobileNumber,
      'poi.number': req['poi.number'],
      'poi.type': Util.Functions.GetIDType(req['poi.number']),
    };
  }

  passwordResetRulesInquiryRes(
    res: *
  ): {body: PasswordResetRulesInquiryResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      isAllowed: body.isAllowed,
      isOTPRequired: body.isOTPRequired,
      validationFields: body?.validationFields?.map((element) => element),
    };
  }

  async changeConsumerPasscodeReq(req: ChangeConsumerPasscodeReqType) {
    // const currentPass = await Util.Functions.RSAEncryption(
    //   req?.currentPasscode,
    // );
    const newPass = await Util.Functions.RSAEncryption(req?.newPasscode);
    const currentPass = req?.currentPass
      ? await Util.Functions.RSAEncryption(req?.currentPass)
      : undefined;
    return {
      action: req.action,
      currentPasscode: currentPass,
      newPasscode: newPass,
      // userName: req.userName,
    };
  }

  changeConsumerPasscodeRes(
    res: *
  ): {body: ChangeConsumerPasscodeResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
      body: {},
    };
  }

  getDevicesListReq(req: GetDevicesListReqType) {
    return {
      'poi.number': req.poiNumber,
      'poi.type': Util.Functions.GetIDType(req.poiNumber),
    };
  }

  getDevicesListRes(res: any) {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
      body: body.userDevices.map((device) => ({
        id: device.id,
        deviceToken: device.deviceToken,
        lastSeenDateTime: device.lastSeenDateAndTime,
        name: device.name,
        os: device.os,
      })),
    };
  }

  removeDeviceReq(req: RemoveDeviceReqType) {
    return {
      removalType: req.removalType,
      poi: {
        poiNumber: req.poiNumber,
        poiType: Util.Functions.GetIDType(req.poiNumber),
      },
    };
  }

  removeDeviceRes(res: any) {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        isSuccess: body.status === '000',
      },
    };
  }

  initiateAbsherChangeMobileVerificationReq(
    req: InitiateAbsherChangeMobileVerificationReqType
  ) {
    return {
      newMobileNumber: req.newMobile,
      poi: {
        poiNumber: req.consumerId,
        poiType: Util.Functions.GetIDType(req.consumerId),
      },
    };
  }

  initiateAbsherChangeMobileVerificationRes(res: any) {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        xVerificationToken: httpHeader.xVerificationToken,
        otpReference: body.otpReference,
        isTahakookVerified: body.isTahakookVerified,
        otpToken: httpHeader.otpToken,
        status: body.status,
      },
    };
  }

  confirmAbsherChangeMobileVerificationReq(
    req: ConfirmAbsherChangeMobileVerificationReqType
  ) {
    return {
      newMobileNumber: req.newMobileNumber,
      otpReference: req.otpReference,
      otpValue: req.otpValue,
      isTahakookVerified:
        typeof req.isTahakookVerified === 'boolean'
          ? req.isTahakookVerified
          : false,
    };
  }

  confirmAbsherChangeMobileVerificationRes(res: any) {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        status: body.status,
      },
    };
  }

  executeARBChangeMobileVerificationReq(
    req: ExecuteARBChangeMobileVerificationReqType
  ) {
    return {
      newMobileNumber: req.newMobileNumber,
      poi: {
        poiNumber: req.consumerId,
        poiType: Util.Functions.GetIDType(req.consumerId),
      },
    };
  }

  executeARBChangeMobileVerificationRes(res: any) {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        status: body.status,
      },
    };
  }

  validateMobileChangeReq(req: ValidateMobileChangeReqType) {
    return {
      newMobileNumber: req.newMobileNumber,
      poi: {
        poiNumber: req.consumerId,
        poiType: Util.Functions.GetIDType(req.consumerId),
      },
    };
  }

  validateMobileChangeRes(res: any) {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        changeRule: body.changeRule,
      },
    };
  }

  changeMobileReq(req: ChangeMobileNumberReqType) {
    return {
      newMobileNumber: req.newMobileNumber,
      poi: {
        poiNumber: req.consumerId,
        poiType: Util.Functions.GetIDType(req.consumerId),
      },
    };
  }

  changeMobileRes(res: any) {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
      body: {},
    };
  }

  async consumerPrivilegeReq(req: ConsumerPrivilegeReqType) {
    const password = await Util.Functions.RSAEncryption(req.password);
    return {
      password: password,
    };
  }

  consumerPrivilegeRes(
    res: any
  ): {body: ConsumerPrivilegeResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        xPrivilegeToken: httpHeader.xPrivilegeToken,
        userId: body.userId,
        phoneNumber: body.phoneNumber,
        firstName: body.firstName,
        familyName: body.familyName,
        email: body.email,
        partyId: body.partyId,
      },
    };
  }

  getPartnerTokenReq(req: getPartnerTokenReqType) {
    return req;
  }

  getPartnerTokenRes(res) {
    return res;
  }

  partyIdsByMobileReq(req: PartyIdsByMobileReqType) {
    return {};
  }

  partyIdsByMobileRes(res: PartyIdsByMobileResType) {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        partyId: body.partyId,
      },
    };
  }
  initiateNafathReq(req: initiateNafathReqType) {
    return req;
  }
  initiateNafathRes(res: any): {body: initiateNafathResType} & APIResponseType {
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
        nafathURL: body.nafathURL,
        nafathRedirectURL: decodeURIComponent(body.nafathRedirectURL),
      },
    };
  }
  confirmNafathReq(req: confirmNafathReqType) {
    return {iamState: req.iamState, iamCode: req.iamCode};
  }
  confirmNafathRes(res: any): {body: confirmNafathResType} & APIResponseType {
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
      body: {status: body.status},
    };
  }

  async consumerUntrustedDeviceReq(req: ConsumerUntrustedDeviceReqType): any {
    const passcode = await Util.Functions.RSAEncryption(req.passcode);
    return {
      poi: {
        poiNumber: Util.Functions.GetValue(req.poiNum),
        poiType: req.poiNum ? Util.Functions.GetIDType(req.poiNum) : '',
      },
      mobileNumber: Util.Functions.GetValue(req.mobile),
      passCode: passcode,
      firstLoginFlg: req.firstLoginFlg,
    };
  }

  acceptNewTermsAfterLoginReq(req: AcceptNewTermsAfterLoginReqType): any {
    return {
      termsVersion: req.termsVersion,
    };
  }

  async acceptNewTermsBeforeLoginReq(
    req: AcceptNewTermsBeforeLoginReqType
  ): any {
    const passcode = await Util.Functions.RSAEncryption(req.passCode);

    return {
      poi: req.poi,
      passCode: passcode,
      termsVersion: req.termsVersion,
    };
  }

  consumerUntrustedDeviceRes(
    res
  ): {body: ConsumerUntrustedDeviceResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
        deviceToken: httpHeader.deviceToken,
        refreshDeviceToken: httpHeader.refreshDeviceToken,
        consumerId: body.consumerId,
        consumerName: body.consumerName,
        consumerStatus: body.consumerStatus,
        mobileNumber: body.mobileNumber,
        wallets: body?.wallets?.map((wallet) => ({
          id: wallet.walletNumber,
          type: wallet.walletType,
          tier: wallet.walletTier,
        })),
        kycDate: body.kycDate,
        isIdExpired: body.isIdExpired,
        isIdValidated: body.isIdValidated,
        idExpiryStatus: body.IdExpiryStatus,
        dateOfBirth: body?.dateOfBirth,
        dateOfBirthHijri: body?.dateOfBirthHijri,
        unverifiedDateOfBirth: body?.unverifiedDateOfBirth,
        unverifiedDateOfBirthHijri: body?.unverifiedDateOfBirthHijri,
      },
    };
  }

  acceptNewTermsLoginRes(res): {body: null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
      body: null,
    };
  }
  getProspectsKYCRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: string} {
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
  consumerAgeValidateReq(req: ConsumerAgeValidateReqType) {
    return {
      dateOfBirth: req.dateOfBirth,
      dateOfBirthHijri: req.dateOfBirthHijri,
      poiType: req.poiType,
    };
  }
  consumerAgeValidateRes(
    res: APIResponseStructureType
  ): APIResponseType & {body: string} {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
      xVerificationToken: httpHeader.xVerificationToken,
    };
  }
}

export default AuthenticationMapping;
