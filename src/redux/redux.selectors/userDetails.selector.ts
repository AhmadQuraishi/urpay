export const getUserDetails = (state) => state.UserDetails;

export const getUserConsumerName = (state) => state.UserDetails?.consumerName;

export const getUserConsumerFirstName = (state) =>
  state.UserDetails?.consumerFirstName;

export const getUserMobile = (state) => state.UserDetails?.mobile;

export const getUserEmail = (state) => state.UserDetails?.email;

export const getUserDateOfBirth = (state) => state.UserDetails?.dateOfBirth;
export const getUserDateOfBirthHijri = (state) =>
  state.UserDetails?.dateOfBirthHijri;

export const getUnverifiedDateOfBirth = (state) =>
  state.UserDetails?.unverifiedDateOfBirth;

export const getUnverifiedDateOfBirthHijri = (state) =>
  state.UserDetails?.unverifiedDateOfBirthHijri;
export const getUserConsumerId = (state) => state.UserDetails?.consumerId;

export const getUserVirtualIBAN = (state) => state.UserDetails?.virtualIBAN;

export const getUserAvailableBalance = (state) =>
  state.UserDetails?.availableBalance;

export const getUserHoldBalance = (state) => state.UserDetails?.holdBalance;

export const getUserCurrentBalance = (state) =>
  state.UserDetails?.currentBalance;

export const getUserDeactivationReasons = (state) =>
  state.UserDetails?.deactivationReasons;

export const getUserConsumerStatus = (state) =>
  state.UserDetails?.consumerStatus;

export const getUserIsKYCValid = (state) => state.UserDetails?.isKYCValid;

export const getUserIsIdExpired = (state) => state.UserDetails?.isIdExpired;

export const getUserProfilePic = (state) => state.UserDetails?.profilePic;

export const getUserProfilePicPath = (state) =>
  state.UserDetails?.profilePicPath;

export const getUserShowProfilePic = (state) =>
  state.UserDetails?.showProfilePic;

export const getUserShowingNameBasedOnLang = (state) =>
  state.UserDetails?.showingNameBasedOnLang;

export const getUserShowingFIrstNameBasedOnLang = (state) =>
  state.UserDetails?.showingFirstNameBasedOnLang;

export const getUserIncomeRange = (state) => state.UserDetails?.incomeRange;

export const getUserJobCategory = (state) => state.UserDetails?.jobCategory;

export const getUserBasicIncomeSource = (state) =>
  state.UserDetails?.basicIncomeSource;

export const getUserEmployer = (state) => state.UserDetails?.employer;

export const getUserEmploymentStatus = (state) =>
  state.UserDetails?.employmentStatus;

export const getUserIsPoliticallyRelated = (state) =>
  state.UserDetails?.isPoliticallyRelated;

export const getUserShowName = (state) => state.UserDetails?.showName;

export const getUserAllowQRCodePaymentBeforeLogin = (state) =>
  state.UserDetails?.allowQRCodePaymentBeforeLogin;

export const getUserMarketPlaceToken = (state) =>
  state.UserDetails?.marketPlaceToken;

export const getUserPreferredLanguage = (state) =>
  state.UserDetails?.preferedLanguage;

export const getUserIsIdValidated = (state) => state.UserDetails?.isIdValidated;

export const getUserPoiNumber = (state) => state.UserDetails?.poiNumber;

export const getUserKycStatus = (state) => state.UserDetails?.kycStatus;

export const getUserStatus = (state) => state.UserDetails?.status;

export const getUserFirstNameAndLastNameBasedOnLang = (state) =>
  state.UserDetails?.firstNameAndLastNameBasedOnLang;

export const getUserIsIdAboutToExpire = (state) =>
  state.UserDetails?.isIdAboutToExpire;

export const getUserNumberOfDaysBeforeIdExpiry = (state) =>
  state.UserDetails?.numberOfDaysBeforeIdExpiry;

export const getUserSeasonId = (state) => state.UserDetails?.seasonId;

export const getUserWalletStatus = (state) => state.UserDetails?.walletStatus;
export const getUserCheckStatus = (state) => state.UserDetails?.checkUserStatus;

export const getUserGender = (state) => state.UserDetails?.gender;

export const getUserNationality = (state) => state.UserDetails?.nationality;
