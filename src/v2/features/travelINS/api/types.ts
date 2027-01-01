import type { APIResponseT } from 'src/api/index.types';

export interface TravelINSInterface {
  createDraftPolicy(
    req: CreateDraftPolicyReqType
  ): APIResponseT<CreateDraftPolicyResType>;

  getTripPlans(policyId: string): APIResponseT<GetTripPlansResType>;

  generateQuotation(
    policyId: string,
    req: GenerateQuotationReqType
  ): APIResponseT<GenerateQuotationResType>;

  generatePolicy(
    policyId: string,
    req: GeneratePolicyReqType
  ): APIResponseT<GeneratePolicyResType>;
}

export type AddressDetailsResource = {
  address1: string;
  address2: string;
  city: string;
  cityAr?: string;
  cityId?: string;
  district: string;
  districtAr?: string;
  districtId?: string;
  postalCode: string;
  region?: string;
  regionAr?: string;
  regionId?: string;
  street: string;
  streetAr: string;
};

export type TravelInsuredPersonResource = {
  age: number;
  dateOfBirth: string;
  email: string;
  firstName: string;
  firstNameAr: string;
  gender: 'FEMALE' | 'MALE';
  lastName: string;
  lastNameAr: string;
  maritalStatus: string;
  mobileNo: string;
  name: string;
  nationalId: string;
  nationality: string;
  passportNo: string;
  secondName: string;
  secondNameAr: string;
  idExpiry: string;
};

export type TravelDetailsResource = {
  endDate: string;
  groupType: string;
  language?: string;
  numberOfMembers: number;
  packageType?: string;
  planType?: string;
  productId: string;
  referenceId: string;
  startDate: string;
  tripDuration: number;
  tripType: string;
};

export type CreateDraftPolicyReqType = {
  addressDetails: AddressDetailsResource;
  insuredPerson: TravelInsuredPersonResource;
  travelDetails: TravelDetailsResource;
};

export type CreateDraftPolicyResType = {
  policyId: string;
};

export type RateCoverageItem = {
  CoverPremium?: number;
  CoverageDescription?: string;
  CoverageDescription_AR?: string;
  CoverageID?: string;
  CoverageName?: string;
  CoverageName_AR?: string;
  IsSelected?: string;
  TravellerSerial?: Record<string, unknown> | null;
};

export type RateTravellerItem = {
  NationalId?: string;
  Age?: number;
  DateOfBirth?: string;
  Email?: string;
  IsPolicyHolder?: boolean;
  IdExpiry?: string;
  MobileNo?: string;
  Name?: string;
  Relationship?: string;
  IsVaccinated?: string;
  PassportNo?: string;
  AgeLoading?: number;
  GrandTotalPremium?: number;
  GroupDiscount?: number;
  CommissionAmount?: number;
  CommissionRate?: number;
  OptionalDiscount?: number;
  OptionalDiscountAmount?: number;
  RateTotalPremium?: number;
  NetPremium?: number;
  TotalPremium?: number;
  VATPremium?: number;
};

export type RatedProduct = {
  Benefit?: string[];
  Coverages?: RateCoverageItem[];
  StartDate?: string;
  TripDuration?: string;
  TripType?: string;
  EndDate?: string;
  PackageType?: string;
  PlanType?: string;
  PlanTypeId?: string;
  ProductType?: string;
  CommissionAmount?: number;
  CommissionRate?: number;
  NetPremium?: number;
  OptionalDiscountAmount?: number;
  TotalPremium?: number;
  RateTotalPremium?: number;
  TotalPremiumWithAddOn?: number;
  VATPremium?: number;
  Travellers?: RateTravellerItem[];
  FinalDiscountString?: string;
};

export type GetTripPlansResType = {
  Errors?: Array<Record<string, unknown>>;
  SourceSystem?: string;
  ReferenceId?: number;
  ReferenceCode?: string;
  GroupType?: string;
  NumberOfMembers?: number;
  BusinessChannel?: number;
  StatusCode?: number;
  RateCode?: string;
  Products?: RatedProduct[];
  BundleId?: string;
  BundlePercentage?: string;
  IsBundle?: boolean;
  [key: string]: unknown;
};

export type GenerateQuotationCoverageItem = {
  CoverageID?: number;
  IsSelected?: string;
  CoverPremium?: number;
};

export type GenerateQuotationReqType = {
  PlanType?: string;
  PlanTypeId?: string;
  TotalPremium?: number;
  RateCode?: string;
  Coverages?: GenerateQuotationCoverageItem[];
  walletNumber?: string;
};

export type   GenerateQuotationResType = {
  PolicyId?: string;
  QuotationNo?: string;
  TotalPremium?: number;
  NetPremium?: number;
  OptionalDiscountAmount?: number;
  VATAmount?: number;
  RateCode?: string;
};

export type GeneratePolicyReqType = {
  action: 'GeneratePolicy';
  walletNumber?: string;
};

export type GeneratePolicyResType = {
  policyId?: string;
  externalPolicyId?: string;
  transactionReferenceNumber?: string;
};
