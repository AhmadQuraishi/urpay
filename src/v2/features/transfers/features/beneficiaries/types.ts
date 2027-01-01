import type { BeneficiaryField } from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';
import {TransferJourney} from 'src/v2/features/transfers/business/constants';

// Screen names for add beneficiary flow
export enum BeneficiaryScreens {
  ALL = 'AllBeneficiaries',
  ADD = 'AddBeneficiary',
  ADD_FORM = 'AddBeneficiaryForm',
  EDIT = 'EditBeneficiary',
  DETAILS = 'BeneficiaryDetails',
  CONFIRM = 'ConfirmBeneficiary',
  OTP = 'OTPBeneficiary',
  ADD_LOCAL_BENEFICIARY_IVR = 'AddLocalBeneficiaryIVR',
  ACTIVATE_IVR = 'ActivateIVRBeneficiary',
  // International screens
  INTERNATIONAL_DETAILS = 'InternationalBeneficiaryDetails',
  INTERNATIONAL_EDIT = 'InternationalEditBeneficiary',
  INTERNATIONAL_ADD = 'InternationalAddBeneficiary',
  INTERNATIONAL_ADD_COUNTRY = 'InternationalAddBeneficiaryCountry',
  INTERNATIONAL_ADD_TRANSFER_DETAILS = 'InternationalAddBeneficiaryTransferDetails',
  INTERNATIONAL_ADD_DETAILS = 'InternationalAddBeneficiaryDetails',
  INTERNATIONAL_ADD_GLOBAL_WALLET = 'InternationalAddGlobalWallet',
  INTERNATIONAL_CONFIRM = 'InternationalConfirmBeneficiary',
  INTERNATIONAL_OTP = 'InternationalOTPBeneficiary',
  INTERNATIONAL_IVR = 'InternationalIVRBeneficiary',
  INTERNATIONAL_ACTIVATE_IVR = 'InternationalActivateIVRBeneficiary',
  INTERNATIONAL_MTO_DETAILS = 'InternationalMtoDetails',
  INTERNATIONAL_TERMS = 'InternationalBeneficiaryTerms',
  // Contact screens
  CONTACT_DETAILS = 'ContactBeneficiaryDetails',
}

// International screens object for convenience
export const InternationalBeneficiaryScreens = {
  DETAILS: BeneficiaryScreens.INTERNATIONAL_DETAILS,
  MTO_DETAILS: BeneficiaryScreens.INTERNATIONAL_MTO_DETAILS,
  EDIT: BeneficiaryScreens.INTERNATIONAL_EDIT,
  ADD: BeneficiaryScreens.INTERNATIONAL_ADD,
  CONFIRM: BeneficiaryScreens.INTERNATIONAL_CONFIRM,
  OTP: BeneficiaryScreens.INTERNATIONAL_OTP,
  IVR: BeneficiaryScreens.INTERNATIONAL_IVR,
} as const;

// Money transfer operator details interface
export interface IMoneyTransferOperatorDetails {
  PayingBranchId: string;
  PayerId: string;
  updateDate: string;
  walletFullName: string;
  updateUser: string;
  createUser: string;
  PayingBranchName: string;
  createDate: string;
}

// Beneficiary request interface
export interface IBeneficiary {
  beneficiary: {
    partyId?: string;
    userId?: string;
    isLocal?: boolean;
    status?: string;
    accountHolderName?: string;
    nickName?: string;
    mobile?: string;
    countryCode?: string;
    firstName?: string;
    lastName?: string;
    fatherName?: string;
    grandFatherName?: string;
    identity?: Record<string, any>;
    receiverCurrency?: string;
    relationship?: string;
    relationship_option?: any;
    citizenship?: string;
    receiverPhoneCountryCode?: string;
    deliveryOption?: string;
  }
  moneyTransferOperators?: Record<string, any>;
}

// Global wallet interface (sourced from remote config)
export interface IWallet {
  walletName: string;
  mtoType: string;
  mtoCode?: string;
  countryIso3Code: string;
  currencyIso3Code: string;
  deliveryOptionCode: string;
  imageURL?: string;
  walletDisplayNameEn?: string;
  walletDisplayNameAr?: string;
  requiredAttributes?: any;
  fieldDefaults?: Array<{fieldName: string; value: any}>;
  defaultBranchId?: string;
  id?: number;
  // Normalized delivery option, mapped from deliveryOptionCode
  deliveryOption?: string;
}

export interface IBeneficiaryState {
  refreshVersion?: number;
  refresh?: () => void;
  beneficiaryRequest?: IBeneficiary;
  beneficiaryId?: string;
  bulkId?: string;
  requestId?: string;
  beneficiaryData?: Record<string, any>;

  // International beneficiary creation state
  country?: {
    countryCode: string;
    countryName?: string;
    countryNameEn?: string;
  };
  deliveryOption?: string;
  currency?: { currencyIso3Code: string; currencyName?: string };
  selectedMTO?: string;
  relationship?: string;
  beneficiaryFields?: BeneficiaryField[]; // BeneficiaryField[] with payloadPaths for payload building
  // Global Wallet beneficiary state
  journeyType?: TransferJourney;
  selectedGlobalWallet?: string;
  globalWallet?: IWallet;
  validationPayload?: IBeneficiary; // Payload used for validation and execution, built from beneficiaryFields
  historyValues?: Record<string, any>; // Previously entered form values for back-navigation restoration
  onSuccess?: () => void;
  onCancel?: () => void;
  isCreateFlow?: boolean;

  setState?: (updater: (prev: IBeneficiaryState) => IBeneficiaryState) => void;

  isLoading?: boolean;
  submitting?: boolean;
  error?: string | null;
}

export interface IBeneficiaryRefreshStates {
  version: number;
  refresh: () => void;
  refreshVersion?: number;
}

export interface IBeneficiaryContextStates extends IBeneficiaryRefreshStates {
  isLoading?: boolean;
  error?: string | null;
}
