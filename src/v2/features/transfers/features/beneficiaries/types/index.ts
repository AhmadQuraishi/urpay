export type CreateAndUpdateDetails = {
  createUser: string;
  createDate: string;
  updateUser?: string;
  updateDate: string;
};

export type Bank = {
  bankId: string;
  bankCode: string;
  bankNameEn: string;
  bankNameAr: string;
};

export type Identity = Record<string, any>;

export interface TBeneficiariesTypes {
  id: string;
  middleName: string;
  fullName: string;
  mobile: string;
  mobileLabel: string;
  email: string[];
  img: string;
  letterThum: string;
  isURPay: boolean;
  tier: string | null;
  beneficiaryId: string;
  partyId: string;
  userId: string;
  isLocal: boolean;
  status: string;
  accountHolderName: string;
  nickName?: string;
  firstName?: string;
  lastName?: string;
  identity: Identity;
  relationship?: string;
  moneyTransferOperators?: string;
  createAndUpdateDetails: CreateAndUpdateDetails;
  bankName: string;
  bank?: Bank;
  iban: string;
  countryCode?: string;
  receiverCurrency?: string;
  receiverPhoneCountryCode?: string;
  deliveryOption?: string;
}
