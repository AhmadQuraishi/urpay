// @flow
import type {APIResponseType} from '../util/types';

export interface BeneficiariesInterface {
  getBeneficiaries(
    req: GetBeneficiariesReqType
  ): Promise<{body: GetBeneficiariesResType} & APIResponseType>;

  createBeneficiary(
    req: CreateBeneficiaryReqType
  ): Promise<{body: CreateBeneficiaryResType} & APIResponseType>;

  deleteBeneficiary(
    req: DeleteBeneficiaryReqType
  ): Promise<{body: DeleteBeneficiaryResType} & APIResponseType>;

  validateBeneficiary(
    req: ValidateBeneficiaryReqType
  ): Promise<{body: ValidateBeneficiaryResType} & APIResponseType>;

  getBeneficiaryDetails(
    req: GetBeneficiaryDetailsReqType
  ): Promise<{body: GetBeneficiaryDetailsResType} & APIResponseType>;

  editBeneficiaryDetails(
    req: EditBeneficiaryDetailsReqType
  ): Promise<{body: EditBeneficiaryDetailsResType} & APIResponseType>;

  ConfirmBeneficiary(
    req: ConfirmBeneficiaryReqType
  ): Promise<{body: ConfirmBeneficiaryResType} & APIResponseType>;

  AmendBeneficiary(
    req: AmendBeneficiaryReqType
  ): Promise<{body: AmendBeneficiaryResType} & APIResponseType>;

  getSupportedMTOs(
    req: GetSupportedMTOsReqType
  ): Promise<{body: GetSupportedMTOsResType} & APIResponseType>;

  getCurrencyMapping(
    req: GetCurrencyMappingReqType
  ): Promise<{body: GetCurrencyMappingResType} & APIResponseType>;

  getH2HRequiredFields(
    req: GetH2HRequiredFieldsReqType
  ): Promise<{body: GetH2HRequiredFieldsResType} & APIResponseType>;

  validateBeneficiaryAccount(
    req: ValidateBeneficiaryAccountReqType
  ): Promise<{body: ValidateBeneficiaryAccountResType} & APIResponseType>;

  getInternationalBanks(
    req: GetInternationalBanksReqType
  ): Promise<{body: GetInternationalBanksResType} & APIResponseType>;

  getInternationalBankDistricts(
    req: GetInternationalBankDistrictsReqType
  ): Promise<{body: GetInternationalBankDistrictsResType} & APIResponseType>;

  getInternationalBankBranches(
    req: GetInternationalBankBranchesReqType
  ): Promise<{body: GetInternationalBankBranchesResType} & APIResponseType>;

  getBenSanctionedStatus(
    req: CheckBenSanctionedReqType
  ): Promise<{body: CheckBenSanctionedResType} & APIResponseType>;
}

export type BENEFICIARY_STATUS =
  | 'ACTIVE'
  | 'BLOCKED'
  | 'INACTIVE'
  | 'MOREINFONEEDED'
  | 'PENDING'
  | 'UNDERREVIEW';

export type GetBeneficiariesReqType = {
  accountHolderName?: string,
  nickName?: string,
  status?: BENEFICIARY_STATUS[],
  limit: number,
  offset: number,
  type: 'INTERNATIONAL' | 'LOCAL',
  countryCodeList?: string[],
  deliveryOptionList?: string[],
  receiverCurrencyList?: string[],
  mto?: string,
  walletName?: string,
  isGlobalWallet?: boolean,
};

export type BeneficiaryDetails = {
  accountHolderName: string,
  address: string,
  amlReferenceId: string,
  bankId: string,
  beneficiaryId: string,
  citizenship: string,
  city: string,
  countryCode: string,
  countryOfBirth: string,
  deliveryOption: string,
  dob: string,
  fatherName: string,
  firstName: string,
  grandFatherName: string,
  iban: string,
  identity: {
    idIssuanceCountry: string,
    idIssuanceDate: string,
    idNumber: string,
    idType: string,
  },
  isLocal: boolean,
  mobile: string,
  moneyTransferOperators: string,
  nickName: string,
  partyId: string,
  receiverCurrency: string,
  receiverPhoneCountryCode: string,
  relationship: string,
  tanentId: string,
  moneyGram: {
    deliveryOption: string,
    agentId: string,
    dynamicFields: {}[],
  },
  hostToHost: {
    accountHolderArabicName: string,
    bban: string,
    branchAddress: string,
    branchCode: string,
    branchName: string,
    buildingNumber: string,
    cityOfBirth: string,
    deliveryOption: string,
    email: string,
    h2hBankCode: string,
    h2hBankId: string,
    h2hBankNameAr: string,
    h2hBankNameEn: string,
    placeOfBirth: string,
    state: string,
    streetName: string,
    zipCode: string,
  },
  updatesNeeded: string,
};

export type GetBeneficiariesResType = {
  count: number,
  beneficiariesList: BeneficiaryDetails[],
};

export type CreateBeneficiaryReqType = {
  beneficiary: {
    accountHolderName: string,
    address?: string,
    bankId?: string,
    citizenship?: string,
    city?: string,
    countryCode?: string,
    countryOfBirth?: string,
    dob?: string,
    fatherName?: string,
    firstName?: string,
    grandFatherName?: string,
    iban?: string,
    status: string,
    identity?: {
      idIssuanceCountry: string,
      idIssuanceDate: string,
      idType: string,
    },
    isLocal: boolean,
    lastName?: string,
    mobile?: string,
    nickName: string,
    receiverCurrency?: string,
    receiverPhoneCountryCode?: string,
    relationship: string,
  },
  moneyTransferOperators: {},
  hostToHost: {
    accountHolderArabicName: string,
    bban: string,
    branchAddress: string,
    branchCode: string,
    branchName: string,
    buildingNumber: string,
    cityOfBirth: string,
    deliveryOption: string,
    email: string,
    h2hBankCode: string,
    h2hBankId: string,
    h2hBankNameAr: string,
    h2hBankNameEn: string,
    placeOfBirth: string,
    state: string,
    streetName: string,
    zipCode: string,
  },
  moneyGram: {
    agentId: string,
    deliveryOption: string,
    dynamicFields: {
      keyValuePair: {fieldName: string, fieldValue: string}[],
    },
    occupation: string,
  },
  arbBeneficiaryValidation?: {
    beneficiaryAccountIdentifier: string,
    beneficiaryBankCode: string,
  },
};

export type CreateBeneficiaryResType = {
  id: string,
  status: 'ACTIVE' | 'UNDERREVIEW',
  requestId?: string,
};

export type DeleteBeneficiaryReqType = {
  id: string,
};

export type DeleteBeneficiaryResType = {};

export type ValidateInternationalBeneficiaryReqType = {
  accountHolderName: string,
  bankId: string,
  branchCode: string,
  branchName: string,
  iban: string,
  mobile: string,
  nickName: string,
  relationship: string,
  type: string,
};

export type ValidateInternationalBeneficiaryResType = {};

export type ValidateBeneficiaryReqType = {
  accountHolderName: string,
  bankId: string,
  branchCode: string,
  branchName: string,
  iban: string,
  mobile: string,
  nickName: string,
  relationship: string,
  type: string,
};

export type ValidateBeneficiaryResType = {};

export type GetBeneficiaryDetailsReqType = {
  beneficiaryId: string,
  invalidateCache?: boolean,
};

export type GetBeneficiaryDetailsResType = {
  fullName: string, //this field added from our side and it contain the showing name
  accountHolderName: string,
  bankCode: string,
  bankName: string,
  branchCode: string,
  branchName: string,
  iban: string,
  identity: {
    idIssuanceCountry: string,
    idIssuanceDate: string,
    idNumber: string,
    idType: string,
  },
  isLocal: boolean,
  mobile: string,
  moneyTransferOperators: string,
  nickName: string,
  partyId: string,
  status: string,
  type: string,
  userId: string,
  address: string,
  citizenship: string,
  city: string,
  countryCode: string,
  countryOfBirth: string,
  currency: string,
  dob: string,
  fatherName: string,
  firstName: string,
  grandFatherName: string,
  idIssuanceCountry: string,
  idNumber: string,
  idType: string,
  lastName: string,
  occupation: string,
  otherRelationship: string,
  purposeOfTransaction: string,
  deliveryOption: string,
  agentId?: string,
  feeInfo: any,
  dynamicFields: {fieldName: string, fieldValue: string}[],
  updatesNeeded: string,
};

export type GetBankFromIFSCReq = {
  ifscCode: String,
};

export type GetBankFromIFSCReqType = {
  ifscCode: String,
};

export type GetBankFromIFSCRes = {
  bankName: String,
  branchCode: String,
};

export type EditBeneficiaryDetailsReqType = {
  accountHolderName: string,
  beneficiaryId: string,
  nickName: string,
  relationship: string,
  fatherName: string,
  firstName: string,
  grandFatherName: string,
  lastName: string,
  moneyGram: {
    deliveryOption: string,
    agentId: string,
    dynamicFields: {}[],
    occupation: string,
  },
  hostToHost: {
    accountHolderArabicName: string,
    bban: string,
    branchAddress: string,
    branchCode: string,
    branchName: string,
    buildingNumber: string,
    cityOfBirth: string,
    deliveryOption: string,
    email: string,
    h2hBankCode: string,
    h2hBankId: string,
    h2hBankNameAr: string,
    h2hBankNameEn: string,
    placeOfBirth: string,
    state: string,
    streetName: string,
    zipCode: string,
  },
};
export type ConfirmBeneficiaryReqType = {
  customerMobileNumber: string,
  beneficiaryID: string,
  beneficiaryAccount: string,
  beneficiaryType: 'LocalBeneficiary' | 'MoneyGram',
  beneficiaryName: string,
};

export type ConfirmBeneficiaryResType = {
  requestId?: string,
};

export type AmendBeneficiaryReqType = {
  AMLReferenceId: string,
  beneficiaryId: string,
  citizenship: string,
  dateOfBirth: string,
  firstName: string,
  lastName: string,
  middleName: string,
};

export type AmendBeneficiaryResType = {
  status: string, // [ ACTIVE, BLOCKED, DELETED, INACTIVE, MOREINFONEEDED, PENDING, UNDERREVIEW ]
};

export type EditBeneficiaryDetailsResType = {
  beneficiaryId: string,
  status: 'ACTIVE' | 'BLOCKED' | 'INACTIVE' | 'UNDERREVIEW',
};

export type GetMTOsOffersReqType = {
  countryCode: string,
  currency: string,
  deliveryOption: string,
};

export type GetMTOsOffersResType = {
  mtos: string[],
};

export type GetSupportedMTOsReqType = {
  countryCode: string,
  currency: string,
  deliveryOption: string,
  journeyType: string,
  bankCode?: string,
};

export type GetSupportedMTOsResType = {
  mtos: string[],
  defaultMto?: string,
};

export type GetCurrencyMappingReqType = {
  isoCode: string,
  mappedCode: string,
  mtoType: 'H2H' | 'MoneyGram',
};

export type GetCurrencyMappingResType = {
  isoCode: string,
  mappedCode: string,
  mtoType: 'H2H' | 'MoneyGram',
};

export type GetH2HRequiredFieldsReqType = {
  bankId: string,
  country: string,
  deliveryOption: string,
  mtoType: 'H2H' | 'MoneyGram',
};

export type GetH2HRequiredFieldsResType = {
  requiredFields: {
    allowableValues: {
      displayOrder: number,
      valueCode: string,
      valueDescriptionAr: string,
      valueDescriptionEn: string,
    }[],
    displayOrder: number,
    fieldDataType: 'date' | 'list' | 'number' | 'text',
    fieldDescriptionAr: string,
    fieldDescriptionEn: string,
    fieldMaxSize: string,
    fieldMinSize: string,
    fieldName: string,
    fieldValidation: string,
  }[],
};

export type ValidateBeneficiaryAccountReqType = {
  clientTimestamp: string,
  beneficiaryAccountIdentifier: string,
  beneficiaryBankCode: string,
  branchCode: string,
  beneficiaryAccountName: string,
};

export type ValidateBeneficiaryAccountResType = {
  beneficiaryAccountStatusCode:
    | 'VALID'
    | 'NOT_EXIST'
    | 'FROZEN'
    | 'DEAD'
    | 'CLOSED',
  beneficiaryAccountStatusDescription: string,
  beneficiaryAccountName: string,
  beneficiaryAccountCurrency: string,
  beneficiaryAlternativeAccountNumber: string,
};

export type GetInternationalBanksReqType = {
  countryISOCode: string,
  mappedCountryCode: string,
  mtoType: string,
};

export type GetInternationalBanksResType = {
  banks: {
    bankCode: string,
    bankId: string,
    bankNameAr: string,
    bankNameEn: string,
    countryIsoCode: string,
    ibanPrefix: string,
    id: string,
    isActive: string,
    lastSyncDate: {
      date: number,
      day: number,
      hours: number,
      minutes: number,
      month: number,
      nanos: number,
      seconds: number,
      time: number,
      timezoneOffset: number,
      year: number,
    },
    mtoType: string,
    processId: string,
    routingIndex: string,
    tanentId: string,
  }[],
};

export type GetInternationalBankDistrictsReqType = {
  bankId: string,
  mtoType: string,
  limit: string,
  offset: string,
};

export type GetInternationalBankDistrictsResType = {
  BankDistricts: {
    districtArabicName: string,
    districtCode: string,
    districtEnglishName: string,
  }[],
  count: number,
};

export type GetInternationalBankBranchesReqType = {
  bankCode: string,
  bankId: string,
  districtCode: string,
  id: string,
  mtoType: string,
  limit: number,
  offset: string,
};

export type CheckBenSanctionedReqType = {
  beneficiaryId: string,
};

export type GetInternationalBankBranchesResType = {
  bankBranches: {
    branchArabicName: string,
    branchCode: string,
    branchEnglishName: string,
    routingCode: string,
  }[],
  count: number,
};

export type CheckBenSanctionedResType = {
  isSanction: boolean,
};

export type GetUnifiedBeneficiaryMtoFieldsReqType = {
  isDisplayed: boolean,
  mtoTypes: string[], // 'RIA' | 'Transfast' | 'MoneyGram' | 'H2H',
};

export type GetUnifiedBeneficiaryMtoFieldsResType = {};

export type GetFrequentBeneficiariesResType = {
  beneficiaries: Array,
  wallets: Array,
};

export type GetH2HWalletRequiredFieldsReqType = {
  countryIso3Code: string,
  currencyIso3Code: string,
  deliveryOptionCode: string,
};

export type GetH2HWalletRequiredFieldsResType = {
  fields: {
    name: string,
    label: string,
    length: number,
    uiFieldType: 'LIST' | 'TEXTFIELD',
    required: 'M' | 'O',
    conditions: any,
    listValue: { displayValue: string, id: string }[],
    validations: { type: string, expression: string }[],
  }[],
};
