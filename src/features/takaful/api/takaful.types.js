//@flow
import type {APIResponseT} from 'src/api/index.types';

export interface TakafulInterface {
  getTakafulPlans(TakafulPlansReqType): APIResponseT<TakafulPlansResType>;
  validateTakafulUser(ValidateUserReqType): APIResponseT<ValidateUserResType>;
  validateTakafulVehicles(
    ValidateVehiclesReqType
  ): APIResponseT<ValidateVehiclesResType>;
  insuranceQuotationTakafulVehicles(
    InsuranceQuotationReqType
  ): APIResponseT<InsuranceQuotationResType>;
  takafulAddDriver(
    takafulAddDriverReqType
  ): APIResponseT<takafulAddDriverResType>;
  takafulDeletDriver(takafulDeletDriverReqType): APIResponseT;
  takafulCarImageUpload(takafulCarImageUploadReqType): APIResponseT;
  takafulPolicyDraft(
    takafulPolicyDraftReqType
  ): APIResponseT<takafulAddDriverResType>;
  takafulPolicyCancel(takafulPolicyCancelReqType): APIResponseT;
  takafulPolicyExecute(
    takafulPolicyExecuteReqType
  ): APIResponseT<takafulPolicyExecuteResType>;
}

export type TakafulPlanBenefitType = {
  benefitCode: string,
  benefitNameAr: string,
  benefitNameEn: string,
  benefitType: string,
};

export type TakafulPlanType = {
  altheqaCommission: number,
  bCareCommission: number,
  benefits: TakafulPlanBenefitType[],
  brokerRenewalNB: number,
  damanCommission: number,
  diamondCommission: number,
  directNBCommission: number,
  eltezamCommission: number,
  longName: string,
  productCode: string,
  renewalDirect: number,
  shortNameAr: string,
  shortNameEn: string,
  tameeniCommission: number,
};

export type TakafulPlansReqType = {};
export type TakafulPlansResType = TakafulPlanType[];

export type ValidateUserReqType = {
  InsuredDateOfBirth: {
    dateType: 'Greg' | 'Hijri',
    dateOfBirth: string,
  },
  InsuredEmail: string,
  InsuredIsCustomer: 'Y' | 'N',
  InsuredPOINumber: string,
  InsuredPOIType: 'IQA' | 'BOR' | 'NAT',
};

export type ValidateUserResType = {
  insuranceRequestId: string,
  personInfo: {
    birthDateGreg: string,
    birthDateHijri: string,
    email: string,
    fullNameAr: string,
    fullNameEn: string,
    poiNumber: string,
    poiType: '0' | '1' | '2',
  },
};
export type ValidateVehiclesReqType = {
  insuranceRequestId: string,
  carOwnerPOINumber: string,
  carOwnerPOIType: 'NAT' | 'IQA' | 'PAS' | 'RGS' | 'BOR',
  istemaraSequenceNumber: number,
  customsCardNumber: string,
  productionYear: number,
  vehicleIdentifierType: '1' | '2',
};
export type ValidateVehiclesResType = {
  VehicleInfo: {
    OwnerName: string,
    Model: string,
    ModelCode: number,
    ModelYear: number,
    productionYear?: number | string,
    Maker: string,
    MakerCode: number,
    BodyDescription: string,
    BodyCode: number,
    Class: number,
    MajorColor: string,
    MinorColor: string,
    ChassisNumber: string,
    Load: number,
    Weight: number,
    Cylinders: number,
    PlateNumber: number,
    PlateText1: string,
    PlateText2: string,
    PlateText3: string,
    PlateTypeCode: number,
    RegistrationPlace: string,
    SequenceNumber: number,
    Region: string,
    VehicleClass: number,
  },
};
export type InsuranceQuotationReqType = {
  insuranceRequestId: string,
  expectedTrailerValue: number,
  expectedVehicleValue: number,
  hasTrailer: Boolean,
  policyStartDate: string,
  productCode: string,
  repairType: string,
  vehicleId: string,
};
export type QuotationDetails = {
  quotaionId: string,
  quotaionReferenceNumber: string,
  productId: string,
  productCode: string,
  shortNameEn: string,
  shortNameAr: string,
  longName: string,
  benefits: [
    {
      quotationBenefitId: string,
      benefitCode: string,
      benefitNameEn: string,
      benefitNameAr: string,
      benefitType: string,
      pricingModel: string,
      amount: Number,
      taxableAmount: Number,
    },
  ],
  deductibles: [
    {
      deductibleId: string,
      deductibleAmount: number,
      policyPremium: number,
      taxableAmount: number,
      deductibleReferenceNumber: string,
      discounts: [
        {
          discountId: number,
          discountType: string,
          discountTypeId: number,
          discountPercentage: number,
          discountAmount: number,
        },
      ],
      dynamicPremiumCoverage: [
        {
          id: string,
          code: string,
          typeId: number,
          amount: number,
          taxableAmount: number,
        },
      ],
    },
  ],
};
export type QuotationDrivers = {
  fullNameAr: string,
  fullNameEn: string,
  dateOfBirthGregorian: string,
  dateOfBirthHijri: string,
  email: string,
  poiNumber: strng,
  poiType: string,
};
export type InsuranceQuotationResType = {
  insuranceRequestId: string,
  quotationDetails: QuotationDetails[],
  insuredData: {
    birthDateGreg: string,
    birthDateHijri: string,
    email: string,
    fullNameAr: string,
    fullNameEn: string,
    poiNumber: string,
    poiType: string,
  },
  vehicleInfo: {
    vehicleId: string,
    sequenceNumber: Number,
    chassisNumber: string,
    plateNumber: Number,
    vehicleModel: Number,
    vehicleMakerDescription: string,
  },
  drivers: QuotationDrivers[],
};

export type takafulAddDriverReqType = {
  insuranceRequestId: string,
  poiNumber: string,
  poiType: string,
  dateOfBirth: string,
  vehicleId: number,
};

export type takafulAddDriverResType = {
  additionalDriverInfo: {
    dateOfBirthGregorian: string,
    dateOfBirthHijri: string,
    fullNameAr: string,
    fullNameEn: string,
    poiNumber: string,
  },
};
export type takafulDeletDriverReqType = {
  insuranceRequestId: string,
  poiNumber: string,
  vehicleId: number,
};
export type VehicleImages = {
  imageId: number,
  imageTitle: number,
  imageMedia: string,
  imageDateTime: string,
  imageLongitude: string,
  imageLatitude: string,
};
export type takafulCarImageUploadReqType = {
  insuranceRequestId: string,
  quotationId: string,
  vehicleId: string,
  productId: string,
  vehicleImages: VehicleImages[],
};
export type userSelections = {
  quotationId: string,
  benefits: [
    {
      quotationBenefitId: string,
    },
  ],
  deductible: {
    deductibleId: string,
  },
};
export type takafulPolicyDraftReqType = {
  walletNumber: string,
  insuranceRequestId: string,
  vehicleId: string,
  userSelections: userSelections,
};

export type takafulPolicyDraftResType = {
  insuranceRequestId: string,
  policyDetails: {
    policyId: string,
    policyReferenceNumber: string,
    policyNumber: string,
    policyIssueDate: string,
    policyEffectiveDate: string,
    policyExpiryDate: string,
  },
  transactionDetails: {
    fullAmount: number,
    discountAmount: number,
    payableAmount: number,
    feeAmount: {
      currency: string,
      value: number,
    },
    vatAmount: {
      currency: string,
      value: number,
    },
  },
  insuredData: {
    dateOfBirthGregorian: string,
    dateOfBirthHijri: string,
    email: string,
    fullNameAr: string,
    fullNameEn: string,
    poiNumber: string,
    poiType: string,
  },
  vehicleInfo: {
    vehicleId: string,
    sequenceNumber: number,
    chassisNumber: string,
    plateNumber: number,
    vehicleModel: number,
    vehicleModelDescription: string,
    vehicleMaker: number,
    vehicleMakerDescription: string,
  },
  drivers: [
    {
      fullNameAr: string,
      fullNameEn: string,
      dateOfBirthGregorian: string,
      dateOfBirthHijri: string,
      poiNumber: string,
      poiType: string,
    },
  ],
  PolicyRequestReferenceNumber: string,
  RequestReferenceNumber: string,
};

export type takafulPolicyCancelReqType = {
  insuranceRequestId: string,
  policyId: string,
  policyRequestReferenceNumber: string,
  requestReferenceNumber: string,
};
export type takafulPolicyExecuteReqType = {
  walletNumber: string,
  insuranceRequestId: string,
  policyId: string,
  policyRequestReferenceNumber: string,
  requestReferenceNumber: string,
};
export type takafulPolicyExecuteResType = {
  transactionReferenceNumber:string
};
