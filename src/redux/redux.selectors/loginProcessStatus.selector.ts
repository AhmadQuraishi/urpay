export const getLoginProcessStatus = (state) => state.LoginProcessStatues;

export const getStrapiToken = (state) => state.LoginProcessStatues?.strapiToken;

export const getLoginPasscode = (state) => state.LoginProcessStatues.passcode;

export const getFirebaseToken = (state) =>
  state.LoginProcessStatues.firebaseToken;

export const getMobile = (state) => state.LoginProcessStatues?.mobile;

export const getOtpRef = (state) => state.LoginProcessStatues?.otpRef;

export const getOtpToken = (state) => state.LoginProcessStatues?.otpToken;

export const getRequiredFields = (state) =>
  state.LoginProcessStatues?.requiredFields;

export const getPoiNumber = (state) => state.LoginProcessStatues?.poiNumber;
export const getAbsherOTPRef = (state) =>
  state.LoginProcessStatues?.absherOTPRef;

export const getAbsherOTPEcho = (state) =>
  state.LoginProcessStatues?.absherOTPEcho;

export const getOtpPurpose = (state) => state.LoginProcessStatues?.otpPurpose;

export const getIsChangeMobile = (state) =>
  state.LoginProcessStatues?.isChangeMobile;

export const getForceUpdateBio = (state) =>
  state.LoginProcessStatues?.forceUpdateBio;

export const getIsChangeMobileRequireVerification = (state) =>
  state.LoginProcessStatues?.isChangeMobileRequireVerification;

export const getIsKid = (state) => state.LoginProcessStatues?.isKid;

export const getIsDefault = (state) => state.LoginProcessStatues?.isDefault;

export const getIsHijri = (state) => state.LoginProcessStatues?.isHijri;

export const getLoginDateOfBirth = (state) =>
  state.LoginProcessStatues?.dateOfBirth;

export const getLoginShowPassCode = (state) =>
  state.LoginProcessStatues?.showPasscode;

export const getLoginPendingTermsAndConditionVersion = (state) =>
  state.LoginProcessStatues?.pendingTermsAndConditionVersion;

export const getIsTahakookVerified = (state) =>
  state.LoginProcessStatues?.isTahakookVerified;
