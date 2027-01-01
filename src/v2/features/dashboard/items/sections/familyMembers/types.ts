export interface IFamilyMember {
  consumerId: string;
  email: string | null;
  incomeRange: string;
  isIdAboutToExpire: boolean;
  isIdExpired: boolean;
  isIdValidated: boolean;
  isKYCValid: boolean;
  jobCategory: string | null;
  kycDate: string;
  mobileNumber: string;
  isKYCAboutToExpire: boolean;
  isIdRenewalEnabled: boolean;
  numberOfDaysBeforeIdExpiry: number;
  numberOfDaysBeforeKYCExpiry: number;
  nameAr: Name;
  nameEn: Name;
  profilePicture: string | null;
  showName: boolean;
  showProfilePicture: boolean;
  status: string;
  notifyFamilyHead: boolean | null;
  wallets: Wallet[];
  freezed: boolean;
}

export interface Name {
  familyName: string;
  fatherName: string;
  firstName: string;
  fullName: string;
  grandFatherName: string;
}

export interface Wallet {
  availableBalance: number;
  currentBalance: number;
  tierId: string;
  type: string;
  walletNumber: string;
  autoTopupDetails: any | null;
}
