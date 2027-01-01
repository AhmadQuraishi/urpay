// @flow

import type {GetNafathRequestStatusTypeResType} from '../features/verification/api/verification.types';
import type {APIResponseType, WalletTypes} from '../util/types';

//======================== Class Interface ==============================

export interface AuthenticationInterface {
  login(req: LoginReqType): Promise<{body: LoginResType} & APIResponseType>;

  consumerOnBoarding(
    req: ConsumerOnBoardingReqType
  ): Promise<{body: ConsumerOnBoardingResType} & APIResponseType>;

  preLogin(
    req: ConsumerPreLoginReqType
  ): Promise<{body: ConsumerPreLoginResType} & APIResponseType>;

  initiateAbsherConsumerVerification(
    req: InitiateAbsherConsumerVerificationReqType
  ): Promise<
    {body: InitiateAbsherConsumerVerificationResType} & APIResponseType,
  >;

  confirmAbsherConsumerVerification(
    req: ConfirmAbsherConsumerVerificationReqType
  ): Promise<
    {body: ConfirmAbsherConsumerVerificationResType} & APIResponseType,
  >;

  initiateARBConsumerVerification(
    req: InitiateARBConsumerVerificationReqType
  ): Promise<{body: InitiateARBConsumerVerificationResType} & APIResponseType>;

  confirmARBConsumerVerification(
    req: ConfirmARBConsumerVerificationReqType
  ): Promise<{body: ConfirmARBConsumerVerificationResType} & APIResponseType>;

  executeYakeenConsumerVerification(
    req: ExecuteYakeenConsumerVerificationReqType
  ): Promise<
    {body: ExecuteYakeenConsumerVerificationResType} & APIResponseType,
  >;

  updateKYC(
    req: UpdateKYCReqType
  ): Promise<{body: UpdateKYCResType} & APIResponseType>;

  generateOTP(
    req: GenerateOTPReqType
  ): Promise<{body: GenerateOTPResType} & APIResponseType>;

  resendOTP(
    req: ResendOTPReqType
  ): Promise<{body: ResendOTPResType} & APIResponseType>;

  validateOTP(
    req: ValidateOTPReqType
  ): Promise<{body: ValidateOTPResType} & APIResponseType>;

  consumerRegisterDevice(
    req: ConsumerRegisterDeviceReqType
  ): Promise<{body: ConsumerRegisterDeviceResType} & APIResponseType>;

  consumerRegisterDevice(
    req: ConsumerRegisterDeviceReqType
  ): Promise<{body: ConsumerRegisterDeviceResType} & APIResponseType>;

  passwordResetAuthorization(
    req: PasswordResetAuthorizationReqType
  ): Promise<{body: PasswordResetAuthorizationResType} & APIResponseType>;

  passwordResetRulesInquiry(
    req: PasswordResetRulesInquiryReqType
  ): Promise<{body: PasswordResetRulesInquiryResType} & APIResponseType>;

  changeConsumerPasscode(
    req: ChangeConsumerPasscodeReqType
  ): Promise<{body: ChangeConsumerPasscodeResType} & APIResponseType>;

  getDevicesList(
    req: GetDevicesListReqType
  ): Promise<{body: GetDevicesListResType} & APIResponseType>;

  removeDevice(
    req: RemoveDeviceReqType
  ): Promise<{body: RemoveDeviceResType} & APIResponseType>;

  initiateAbsherChangeMobile(
    req: InitiateAbsherChangeMobileVerificationReqType
  ): Promise<
    {body: InitiateAbsherChangeMobileVerificationResType} & APIResponseType,
  >;

  confirmAbsherChangeMobile(
    req: ConfirmAbsherChangeMobileVerificationReqType
  ): Promise<
    {body: ConfirmAbsherChangeMobileVerificationResType} & APIResponseType,
  >;

  executeARBChangeMobile(
    req: ExecuteARBChangeMobileVerificationReqType
  ): Promise<
    {body: ExecuteARBChangeMobileVerificationResType} & APIResponseType,
  >;

  validateMobileChange(
    req: ValidateMobileChangeReqType
  ): Promise<{body: ValidateMobileChangeResType} & APIResponseType>;

  changeMobile(
    req: ChangeMobileNumberReqType
  ): Promise<{body: ChangeMobileNumberResType} & APIResponseType>;

  consumerPrivilege(
    req: ConsumerPrivilegeReqType
  ): Promise<{body: ConsumerPrivilegeResType} & APIResponseType>;

  updateConsumerMobileNumber(
    req: UpdateConsumerMobileNumberReqType
  ): Promise<{body: UpdateConsumerMobileNumberResType} & APIResponseType>;

  getPartnerToken(
    req: getPartnerTokenReqType
  ): Promise<{body: getPartnerTokenResType} & APIResponseType>;

  partyIdsByMobile(
    req: PartyIdsByMobileReqType
  ): Promise<{body: PartyIdsByMobileResType} & APIResponseType>;
  initiateNafath(
    req: initiateNafathReqType
  ): Promise<{body: initiateNafathResType} & APIResponseType>;
  confirmNafath(
    req: confirmNafathReqType
  ): Promise<{body: confirmNafathResType} & APIResponseType>;
  initiateNafathConsumerVerification(
    req: InitiateNafathConsumerVerificationReqType
  ): Promise<
    {body: InitiateNafathConsumerVerificationResType} & APIResponseType,
  >;

  consumerUntrustedDeviceMobileChange(
    req: ConsumerUntrustedDeviceReqType
  ): Promise<{body: ConsumerRegisterDeviceResType} & APIResponseType>;
}

//========================================================================
export type LoginReqType = {
  poiNum?: string,
  mobileNumber?: string,
  otpToken?: string,
  passCode: string,
  firstLoginFlag?: boolean,
};

export type LoginResType = {
  userId: string,
  consumerId: string,
  consumerName: string,
  consumerStatus: string,
  isEDDSurveyRequired?: boolean,
  mobileNumber: string,
  wallets: {id: string, type: WalletTypes, tier: string}[],
  kycStatus: string,
  kycDate: string,
  idValidationStatus: string,
  isIdValidated: boolean,
  idExpiryStatus: string,
  securityToken: string,
  refreshSecurityToken: string,
  principleId: string,
  principleType: string,
  sessionId: string,
  pendingTermsAndConditionVersion: string | null,
};

export type GenerateOTPReqType = {
  mobileNumber: string,
  poiNumber?: string,
  params?: Record<string, string>,
  purpose?: string,
};

export type GenerateOTPResType = {
  OTPReference: string,
  OTPToken: string,
};

export type ResendOTPReqType = {
  mobileNumber: string,
  otpRef: string,
  params: string[],
  purpose: string,
};

export type ResendOTPResType = {
  OTPReference: string,
  OTPToken: string,
};

export type ValidateOTPReqType = {
  mobileNumber: string,
  otp: string,
  otpRef: string,
  otpToken?: string,
  params?: Record<string, string>,
  purpose: string,
};

export type ValidateOTPResType = {
  otpToken?: string,
};

export type ConsumerPreLoginReqType = {
  mobile: string,
  poiNum: string,
  nafathRequestId?: string,
};

export type ConsumerPreLoginResType = {
  isRegistered: boolean,
  isMobileChanged: boolean,
  forceResetPasscode: boolean,
  isBlocked: boolean,
  hasUser: boolean,
} & GetNafathRequestStatusTypeResType;

export type ConsumerOnBoardingReqType = {
  poiNum: string,
  mobileNumber: string,
  passCode: string,
  OTPRefrence: string,
  referrerCustomerId?: string,
  unverifiedDateOfBirth: string,
  unverifiedDateOfBirthHijri: string,
  refererCode?: string,
};

export type ConsumerOnBoardingResType = {
  consumerId: string,
  walletNum: string,
  walletTier: string,
  deviceToken: string,
  securityToken: string,
};

export type InitiateAbsherConsumerVerificationReqType = {
  purpose: string,
};

export type InitiateAbsherConsumerVerificationResType = {
  otpReference: string,
  otpEcho: string,
  otpToken: string,
};

export type ConfirmAbsherConsumerVerificationReqType = {
  consumerId: string,
  otpReference: string,
  otpEcho: string,
  otpValue: string,
};
//todo check the expected status with BE
export type ConfirmAbsherConsumerVerificationResType = {
  status?: string,
};

export type InitiateNafathConsumerVerificationReqType = {
  consumerId?: string,
  purpose: string,
};
export type InitiateNafathConsumerVerificationResType = {
  transId: string,
  random?: number,
  nafathRequestId: string,
};
export type InitiateARBConsumerVerificationReqType = {
  consumerId: string,
};
export type InitiateARBConsumerVerificationResType = {
  isVerified: boolean,
};

export type ConfirmARBConsumerVerificationReqType = {
  consumerId: string,
  otpReference: string,
  otpEcho: string,
  otpValue: string,
};

export type ConfirmARBConsumerVerificationResType = {
  status: string,
};

export type ExecuteYakeenConsumerVerificationReqType = {
  consumerId: string,
  dateOfBirth?: string,
  idExpiryDate?: string,
};

export type ExecuteYakeenConsumerVerificationResType = {
  status: string,
};

export type UpdateKYCReqType = {
  consumerId: string,
  basicIncomeSource: string,
  employer: string,
  employmentStatus: string,
  incomeRange: string,
  jobCategory: string,
  email: string,
  jobTitle: string,
  isPoliticallyRelated: boolean,
  additionalIncomeSource?: string,
};

export type UpdateKYCResType = {
  consumerStatus: string,
};

export type ReactivateDormantAccountRes = {
  reverseTransferDormantWalletsAccountStatus?:
    | 'NO_REVERSE_TRANSACTION_NEED'
    | 'REVERSE_TRANSACTION_SENT'
    | 'REVERSE_TRANSACTION_FAILED',
};

export type ConsumerRegisterDeviceReqType = {
  mobile: string,
  poiNum: string,
  passcode: string,
};

export type ConsumerRegisterDeviceResType = {
  deviceToken: string,
  refreshDeviceToken: string,
};

export type RefreshSessionReqType = {};

export type RefreshSessionResType = {};
export type PasswordResetAuthorizationReqType = {
  mobileNumber: string,
  poiNumber: number,
  validationFields: any,
  action?: 'update' | 'reset',
};

export type PasswordResetAuthorizationResType = {
  OTPToken: string,
};

export type PasswordResetRulesInquiryReqType = {
  mobileNumber?: string,
  isLogedIn: boolean,
};

export type PasswordResetRulesInquiryResType = {
  isAllowed?: boolean,
  isOTPRequired?: boolean,
  validationFields?: Array<string>,
};

export type ChangeConsumerPasscodeReqType = {
  action: string,
  currentPass?: number,
  newPasscode?: number,
  userName: string,
};

export type ChangeConsumerPasscodeResType = {};

export type GetDevicesListReqType = {
  poiNumber: string,
};

export type GetDevicesListResType = {
  id: string,
  deviceToken: string,
  lastSeenDateTime: string,
  name: string,
  os: 'Android' | 'IOS',
}[];

export type RemoveDeviceReqType = {
  deviceId: string,
  removalType: 'TRUSTED' | 'LOGGED' | 'REGISTER',
  poiNumber: string,
};
export type RemoveDeviceResType = {
  isSuccess: boolean,
};

export type ConsumerPrivilegeReqType = {
  password: string,
};
export type ConsumerPrivilegeResType = {
  xPrivilegeToken: string,
  userId: string,
  phoneNumber: string,
  firstName: string,
  familyName: string,
  email: string,
  partyId: string,
};

export type InitiateAbsherChangeMobileVerificationReqType = {
  consumerId: string,
  newMobile: string,
};

export type InitiateAbsherChangeMobileVerificationResType = {
  otpReference: string,
  status: string,
};

export type ConfirmAbsherChangeMobileVerificationReqType = {
  newMobileNumber: string,
  otpReference: string,
  otpValue: string,
  isTahakookVerified: boolean,
};

export type ConfirmAbsherChangeMobileVerificationResType = {
  status: string,
  otpToken: string,
};

export type ExecuteARBChangeMobileVerificationReqType = {
  newMobileNumber: string,
  consumerId: string,
};
export type ExecuteARBChangeMobileVerificationResType = {
  status: string,
};

export type ValidateMobileChangeReqType = {
  newMobileNumber: string,
  consumerId: string,
};

export type ValidateMobileChangeResType = {
  changeRule: string,
};

export type ChangeMobileNumberReqType = {
  newMobileNumber: string,
  consumerId: string,
};

export type UpdateConsumerMobileNumberResType = {};

export type getPartnerTokenReqType = {};

export type getPartnerTokenResType = {
  firebase_token: {
    return: string,
    token: string,
  },
  strapi_token: {
    content: string,
    iv: string,
  },
};

export type PartyIdsByMobileReqType = {
  mobileNumber: string,
};

export type PartyIdsByMobileResType = {
  partyId: string,
};
export type initiateNafathReqType = {
  action: 'INITIATE_IAM',
};
export type initiateNafathResType = {
  nafathURL: string,
  nafathRedirectURL: string,
};
export type confirmNafathReqType = {
  iamState: string,
  iamCode: string,
};
export type confirmNafathResType = {
  status: string,
};

export type nafathCallback = {
  NafathAction: [
    'nafath-id-verification-success',
    'nafath-id-verification-reject',
  ],
};

export type ConsumerUntrustedDeviceReqType = {
  mobile: string,
  poiNum: string,
  passcode: string,
  firstLoginFlg: boolean,
};

export type ConsumerUntrustedDeviceResType = {
  deviceToken: string,
  refreshDeviceToken: string,
  consumerId: string,
  consumerName: string,
  consumerStatus: string,
  mobileNumber: string,
  wallets: [
    {
      walletNumber: string,
      walletType: string,
      walletTier: string,
    },
  ],
  kycDate: string,
  isIdExpired: boolean,
  isIdValidated: boolean,
  dateOfBirth: string,
  dateOfBirthHijri: string,
  unverifiedDateOfBirth: string,
  unverifiedDateOfBirthHijri: string,
};

export type getProspectsKYCReqType = {
  poiNumber: string,
  poiType: string,
};
export type AcceptNewTermsAfterLoginReqType = {
  termsVersion: string,
};

export type AcceptNewTermsBeforeLoginReqType = {
  poi: {
    poiNumber: string,
    poiType: 'IQA' | 'BOR' | 'NAT',
  },
  passCode: string,
  termsVersion: string,
};

export type ConsumerAgeValidateReqType = {
  poiType: 'IQA' | 'BOR' | 'NAT',
  dateOfBirth?: string,
  dateOfBirthHijri?: string,
};
