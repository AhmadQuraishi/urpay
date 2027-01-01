// @flow
import type {ResponseWrapper} from '../types/utils/index.ts';
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  GetConsumerDetailsResType,
  GetConsumerIdRenewalReqType,
  GetConsumerProfileDisplayDetailsReqType,
  GetConsumerProfileDisplayDetailsResType,
  GetYakeenEligibilityReqType,
  GetYakeenEligibilityResType,
  UpdateYakeenUserInformationReqType,
  UpdateYakeenUserInformationResType,
  GetWalletConsumedLimitReqType,
  UpdateConsumerMobileTahaqoqReqType,
  UpdateProfileDetailsReqType,
  UpdateProfileDetailsResType,
} from './consumerMng.types';
import type {
  AddressUpdateReqType,
  GetConsumerIdRenewalResType,
  GetNationalAddressControllersInquiryResType,
  UpgradeConsumerRulesReqType,
  GetNationalAddressControllersTransformed,
} from './consumerMng.types';
import API from 'urpay/api';
import type {UserAddressType} from 'urpay/redux/types';
import type {ErrorResponseT, SuccessResponseT} from './index.types';

class ConsumerMngMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getConsumerDetailsRes(
    res: any
  ): {body: GetConsumerDetailsResType} & APIResponseType {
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
        allowPromotions: body.consumer.allowPromotionsAndAdvertisements,
        allowQRCodePaymentBeforeLogin:
          body.consumer.allowQRCodePaymentBeforeLogin,
        consumerId: body.consumer.id,
        email: body.consumer.email,
        incomeRange: body.consumer.incomeRange,
        basicIncomeSource: body.consumer.basicIncomeSource,
        employer: body.consumer.employer,
        employmentStatus: body.consumer.employmentStatus,
        jobTitle: body.consumer.jobTitle,
        isIdExpired: body.consumer.isIdExpired,
        isIdValidated: body.consumer.isIdValidated,
        dateOfBirth: body.consumer.dateOfBirth,
        dateOfBirthHijri: body.consumer.dateOfBirthHijri,
        jobCategory: body.consumer.jobCategory,
        kycDate: body.consumer.kycDate,
        isKYCValid: body.consumer.isKYCValid,
        kycStatus: body.consumer.isKYCValid ? 'ACTIVE' : 'INACTIVE',
        mobile: body.consumer.mobileNumber,
        poiNumber: body.consumer.poiDetails.poi.poiNumber,
        isTahakookVerified: body.consumer.isTahakookVerified === true,
        isPoliticallyRelated: body.consumer.isPoliticallyRelated === true,
        name: {
          ar: body.consumer.nameAr.fullName,
          en: body.consumer.nameEn.fullName,
        },
        firstName: {
          ar: body.consumer.nameAr.firstName,
          en: body.consumer.nameEn.firstName,
        },
        familyName: {
          ar: body.consumer.nameAr.familyName,
          en: body.consumer.nameEn.familyName,
        },
        deactivationReasons: body.consumer.deactivationReasons,
        profilePic: body.consumer.profilePicture,
        showName: body.consumer.showName,
        showProfilePic: body.consumer.showProfilePicture,
        preferedLanguage: body.consumer.preferedLanguage?.toLowerCase(),
        consumerStatus: body.consumer.status,
        status: body.consumer.isKYCValid === true ? 'ACTIVE' : 'INACTIVE',
        wallets: body.consumer.wallets.map((wallet) => ({
          id: wallet.id,
          tierId: wallet.tierId,
          WalletTypes: wallet.type,
          walletNum: wallet.walletNumber,
          virtualIBAN: wallet.virtualIBAN,
        })),
        consumerAddress: body.consumer.address
            ? {
                ...body.consumer.address,
                isAddressFilled: !!body.consumer.address?.isAddressFilled,
              }
          : {isAddressFilled: false},
        isIdAboutToExpire: body.isIdAboutToExpire,
        isIdRenewalEnabled: body.isIdRenewalEnabled,
        poiExpiryDate: body.consumer.poiDetails.poiExpiryDate,
        poiExpiryDateHijri: body.consumer.poiDetails.poiExpiryDateHijri,
        numberOfDaysBeforeIdExpiry: body.numberOfDaysBeforeIdExpiry,
        pendingLinkToFamilyRequestsCount: body.pendingLinkToFamilyRequestsCount,
        showBalance: body.consumer.showBalance,
        blocks: body.consumer.blocks,
        checkUserStatus: body.consumer.status,
        isKYCAboutToExpire: body.isKYCAboutToExpire,
        numberOfDaysBeforeKYCExpiry: body.numberOfDaysBeforeKYCExpiry,
        gender: body.consumer.gender,
        virtualIBAN: body.consumer.virtualIBAN,
        isNafathNeeded: body?.consumer?.isNafathNeeded,
        riskFactorCode: body?.consumer?.riskFactorCode,
        isEDDSurveyRequired: body?.consumerDetailsRules?.isEDDSurveyRequired,
        nameEn: body.consumer.nameEn,
        nationality: body.consumer.nationality,
        countryOfBirth: body.consumer.countryOfBirth,
      },
    };
  }

  getConsumerProfileDisplayDetailsReq(
    req: GetConsumerProfileDisplayDetailsReqType
  ): any {
    return {
      mobileNumber: req.mobile || undefined,
      walletNumber: req.walletNum || undefined,
    };
  }

  getConsumerProfileDisplayDetailsRes(
    res: any
  ): {body: GetConsumerProfileDisplayDetailsResType} & APIResponseType {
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
        img: body.consumer.logo,
        name: {
          en: body.consumer.displayNameEn,
          ar: body.consumer.displayNameAr,
        },
      },
    };
  }

  getYakeenEligibilityReq(req: GetYakeenEligibilityReqType): any {
    return {
      updateType: req.updateType,
    };
  }

  getYakeenEligibilityRes(
    res: any
  ): {body: GetYakeenEligibilityResType} & APIResponseType {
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
        isEligible: body?.isEligible === true,
      },
    };
  }

  updateYakeenUserInformationReq(
    req: UpdateYakeenUserInformationReqType
  ): any {
    return {
      updateType: req.updateType,
    };
  }

  updateYakeenUserInformationRes(
    res: any
  ): {body: UpdateYakeenUserInformationResType} & APIResponseType {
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
        fullName: body?.fullName,
        fullNameAr: body?.fullNameAr,
        idExpirationDate: body?.idExpirationDate,
      },
    };
  }

  executeConsumerIdRenewalReq(req: GetConsumerIdRenewalReqType): any {
    return {
      dateOfBirth: req.dateOfBirth || undefined,
      action: req.action || API.CONSTANTS.CONSUMER_ID_RENEWAL.action,
    };
  }

  executeConsumerKidIdRenewalReq(req: GetConsumerIdRenewalReqType): any {
    return {
      dateOfBirth: req.dateOfBirth || undefined,
      familyMemberConsumerId: req.familyMemberConsumerId || undefined,
      action: req.action || API.CONSTANTS.CONSUMER_ID_RENEWAL.action,
    };
  }

  executeConsumerIdRenewalRes(
    res: any
  ): {body: GetConsumerIdRenewalResType} & APIResponseType {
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

  updateProfileDetailsReq(req: UpdateProfileDetailsReqType): any {
    return {
      action: req.action,
      allowPromotionsAndAdvertisements: req.allowPushNotifications,
      allowQRCodePaymentBeforeLogin: req.allowQRPaymentBeforeLogin,
      profilePicture: req.profilePicture || undefined,
      preferredLanguage: req.preferredLanguage || 'EN',
      showName: req.showName,
      showProfilePicture: req.showProfilePicture,
      showBalance: req.showBalance,
    };
  }

  updateProfileDetailsRes(
    res: any
  ): {body: UpdateProfileDetailsResType} & APIResponseType {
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
      body: {status: '001', remainingAttempts: 10},
    };
  }

  getWalletConsumedLimitReq(req: GetWalletConsumedLimitReqType) {
    return {
      walletNumber: req.walletId,
      transactionRequestTypeId: req.transactionId,
      transactionGroupId: req.transactionGroupId,
    };
  }

  getWalletConsumedLimitRes(res: *) {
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
      body: body?.consumptions || [],
      ...(body || {}),
    };
  }

  addressUpdateReq(req: AddressUpdateReqType) {
    return {
      address: {
        additionalNumber: req.additionalNumber,
        buildingNumber: req.buildingNumber,
        buildingType: req.buildingType,
        city: req.city,
        country: req.country,
        district: req.district,
        locationX: req.locationX,
        locationY: req.locationY,
        postalCode: req.postalCode,
        region: req.region,
        shortAddress: req.shortAddress || undefined,
        streetName: req.streetName,
        unitNumber: req.unitNumber,
        action: req.action,
        verificationSource: req.verificationSource,
      },
    };
  }

  addressUpdateRes(res: *) {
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

  getUserAddressRes(
    res: ResponseWrapper<{consumer: {address: UserAddressType}} | null>
  ): any {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null || !body?.consumer?.address) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    const {
      additionalNumber,
      addressVerifiedSource,
      buildingNumber,
      buildingType,
      city,
      country,
      createAddressDate,
      district,
      isAddressFilled,
      locationX,
      locationY,
      postalCode,
      region,
      shortAddress,
      streetName,
      unitNumber,
      updateAddressDate,
    } = body.consumer.address;

    return {
      withError: false,
      body: {
        address: {
          additionalNumber,
          addressVerifiedSource,
          buildingNumber,
          buildingType,
          city,
          country,
          createAddressDate,
          district,
          isAddressFilled,
          locationX,
          locationY,
          postalCode,
          region,
          shortAddress,
          streetName,
          unitNumber,
          updateAddressDate,
        },
      },
    };
  }

  upgradeConsumerRulesReq(req: upgradeConsumerRulesReqType) {
    return {
      invalidateCache: req?.invalidateCache,
      unverifiedDateOfBirth: req?.unverifiedDateOfBirth,
      unverifiedDateOfBirthHijri: req?.unverifiedDateOfBirthHijri,
    };
  }

  upgradeConsumerRulesRes(res: *): * {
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
        familyLinkPendingRequestCategory: body.familyLinkPendingRequestCategory,
        hasPendingMobileChangeRequest: body.hasPendingMobileChangeRequest,
        requiresNafath: body.requiresNafath,
        requiresDigitalIdVerification: body?.requiresDigitalIdVerification,
        isDigitalIdGracePeriodExpired: body?.isDigitalIdGracePeriodExpired,
        requiresTahakook: body.requiresTahakook,
        hasPendingLinkToFamilyRequest: body.hasPendingLinkToFamilyRequest,
        isVerifiedByProspect: body.isVerifiedByProspect,
        mobileNumber: body.mobileNumber,
        requiresParentVerification: body.requiresParentVerification,
        requiresKYC: body?.requiresKYC,
        kycRequiredReason: body?.kycRequiredReason,
      },
    };
  }

  updateConsumerMobileTahaqoqReq(req: UpdateConsumerMobileTahaqoqReqType): * {
    return {
      newMobileNumber: `+966${req.mobileNumber.substr(1)}`,
      poi: {
        poiNumber: req.poiNumber,
        poiType: req.poiType,
      },
    };
  }

  updateConsumerMobileTahaqoqRes(res: *): * {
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
      body: {},
    };
  }

  getNationalAddressControllersRes(
    res: ResponseWrapper<GetNationalAddressControllersInquiryResType>
  ): ResponseWrapper<GetNationalAddressControllersTransformed | null> {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null || !body) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        isGeneralEnabled: body.systemParameters.NAT_ADDR_GENERAL_C === 'Y',
        isDatalakeEnabled: body.systemParameters.NAT_ADDR_DATALAKE_C === 'Y',
        isNeoteckEnabled: body.systemParameters.NAT_ADDR_SPL_NEOTECK_C === 'Y',
      },
    };
  }
}

export default ConsumerMngMapping;
