/**
 * Beneficiaries API Types
 *
 * Copy of src/api/beneficiaries.types.js for v2 transfers API.
 * Request/response types for beneficiaries, MTOs, banks, etc.
 */

import type {APIResponseType} from 'src/util/types';

export type BENEFICIARY_STATUS =
  | 'ACTIVE'
  | 'BLOCKED'
  | 'INACTIVE'
  | 'MOREINFONEEDED'
  | 'PENDING'
  | 'UNDERREVIEW';

export type GetBeneficiariesReqType = {
  accountHolderName?: string;
  nickName?: string;
  status?: BENEFICIARY_STATUS[];
  limit: number;
  offset: number;
  type: 'INTERNATIONAL' | 'LOCAL';
  countryCodeList?: string[];
  deliveryOptionList?: string[];
  receiverCurrencyList?: string[];
  mto?: string;
  walletName?: string;
  isGlobalWallet?: boolean;
};

export type BeneficiaryDetails = {
  accountHolderName: string;
  address: string;
  amlReferenceId: string;
  bankId: string;
  beneficiaryId: string;
  citizenship: string;
  city: string;
  countryCode: string;
  countryOfBirth: string;
  deliveryOption: string;
  dob: string;
  fatherName: string;
  firstName: string;
  grandFatherName: string;
  iban: string;
  identity: {
    idIssuanceCountry: string;
    idIssuanceDate: string;
    idNumber: string;
    idType: string;
  };
  isLocal: boolean;
  mobile: string;
  moneyTransferOperators: string;
  nickName: string;
  partyId: string;
  receiverCurrency: string;
  receiverPhoneCountryCode: string;
  relationship: string;
  tanentId: string;
  moneyGram?: {
    deliveryOption: string;
    agentId: string;
    dynamicFields: Record<string, unknown>[];
  };
  hostToHost?: Record<string, unknown>;
  updatesNeeded: string;
};

export type GetBeneficiariesResType = {
  count: number;
  beneficiariesList: BeneficiaryDetails[];
};

export type CreateBeneficiaryReqType = {
  beneficiary: {
    accountHolderName: string;
    address?: string;
    bankId?: string;
    citizenship?: string;
    city?: string;
    countryCode?: string;
    countryOfBirth?: string;
    dob?: string;
    fatherName?: string;
    firstName?: string;
    grandFatherName?: string;
    iban?: string;
    status: string;
    identity?: {
      idIssuanceCountry: string;
      idIssuanceDate: string;
      idType: string;
    };
    isLocal: boolean;
    lastName?: string;
    mobile?: string;
    nickName: string;
    receiverCurrency?: string;
    receiverPhoneCountryCode?: string;
    relationship: string;
  };
  moneyTransferOperators: Record<string, unknown>;
  hostToHost?: Record<string, unknown>;
  moneyGram?: Record<string, unknown>;
  arbBeneficiaryValidation?: {
    beneficiaryAccountIdentifier: string;
    beneficiaryBankCode: string;
  };
};

export type CreateBeneficiaryResType = {
  id: string;
  status: 'ACTIVE' | 'UNDERREVIEW';
  requestId?: string;
};

export type DeleteBeneficiaryReqType = {id: string};
export type DeleteBeneficiaryResType = Record<string, unknown>;

export type ValidateInternationalBeneficiaryReqType = {
  accountHolderName: string;
  bankId: string;
  branchCode: string;
  branchName: string;
  iban: string;
  mobile: string;
  nickName: string;
  relationship: string;
  type: string;
};

export type ValidateInternationalBeneficiaryResType = Record<string, unknown>;

export type ValidateBeneficiaryReqType = {
  accountHolderName: string;
  bankId: string;
  branchCode: string;
  branchName: string;
  iban: string;
  mobile: string;
  nickName: string;
  relationship: string;
  type: string;
};

export type ValidateBeneficiaryResType = Record<string, unknown>;

export type GetBeneficiaryDetailsReqType = {
  beneficiaryId: string;
  invalidateCache?: boolean;
};

export type GetBeneficiaryDetailsResType = Record<string, any>;

// Generic API response wrapper used by Beneficiaries mapping (withError, errorCode, body)
export type ApiResponse<TBody> = {
  withError: boolean;
  errorCode?: string;
  body: TBody | null;
};

// Concrete response type for getBeneficiaryDetails
export type GetBeneficiaryDetailsApiResponse =
  ApiResponse<GetBeneficiaryDetailsResType>;

export type GetBankFromIFSCReq = {ifscCode: string};
export type GetBankFromIFSCReqType = {ifscCode: string};
export type GetBankFromIFSCRes = {bankName: string; branchCode: string};

export type EditBeneficiaryDetailsReqType = {
  accountHolderName?: string;
  beneficiaryId: string;
  nickName?: string;
  relationship?: string;
  fatherName?: string;
  firstName?: string;
  grandFatherName?: string;
  lastName?: string;
  beneficiary?: Record<string, unknown>;
  moneyTransferOperators?: Record<string, unknown>;
  moneyGram?: Record<string, unknown>;
  hostToHost?: Record<string, unknown>;
};

export type ConfirmBeneficiaryReqType = {
  customerMobileNumber: string;
  beneficiaryID: string;
  beneficiaryAccount: string;
  beneficiaryType: 'LocalBeneficiary' | 'MoneyGram';
  beneficiaryName: string;
};

export type ConfirmBeneficiaryResType = Record<string, unknown>;

export type AmendBeneficiaryReqType = {
  AMLReferenceId: string;
  beneficiaryId: string;
  citizenship: string;
  dateOfBirth: string;
  firstName: string;
  lastName: string;
  middleName: string;
};

export type AmendBeneficiaryResType = {status: string};

export type EditBeneficiaryDetailsResType = {
  beneficiaryId: string;
  status: 'ACTIVE' | 'BLOCKED' | 'INACTIVE' | 'UNDERREVIEW';
};

// MTO-related request/response types have been moved to `MTO.types.ts`.

export type ValidateBeneficiaryAccountReqType = {
  clientTimestamp: string;
  beneficiaryAccountIdentifier: string;
  beneficiaryBankCode: string;
  branchCode: string;
  beneficiaryAccountName: string;
};

export type ValidateBeneficiaryAccountResType = Record<string, unknown>;

export type GetInternationalBanksReqType = {
  countryISOCode: string;
  mappedCountryCode: string;
  mtoType: string;
};

export type GetInternationalBanksResType = {body?: unknown; banks?: unknown[]};

export type GetInternationalBankDistrictsReqType = {
  bankId: string;
  mtoType: string;
  limit?: string | number;
  offset?: string | number;
};

export type GetInternationalBankDistrictsResType = {body?: unknown};

export type GetInternationalBankBranchesReqType = {
  bankCode: string;
  bankId: string;
  districtCode: string;
  id: string;
  mtoType: string;
  limit?: number;
  offset?: string | number;
};

export type CheckBenSanctionedReqType = {beneficiaryId: string};

export type GetInternationalBankBranchesResType = {
  body?: unknown;
  bankBranches?: unknown[];
};

export type CheckBenSanctionedResType = {
  isSanction: boolean;
  sanctionToken?: string;
};

export type GetFrequentBeneficiariesResType = {
  beneficiaries?: unknown[];
  wallets?: unknown[];
};
