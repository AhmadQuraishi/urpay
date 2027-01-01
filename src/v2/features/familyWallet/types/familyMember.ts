// Common Types
type Name = {
    familyName: string;
    fatherName: string;
    firstName: string;
    fullName: string;
    grandFatherName: string;
  };
  
  type Amount = {
    value: number;
    currency: string;
  };
  
  export type AutoTopupDetails = {
    id: string;
    familyHeadWalletNumber: string;
    familyMemberWalletNumber: string;
    frequency: "DAILY" | "WEEKLY" | "MONTHLY";
    day: number | null;
    amount: Amount;
    status: "ACTIVE" | "INACTIVE";
    createDateAndTime: string;
    updateDateAndTime: string;
    lastRunDateAndTime: string | null;
    lastRunStatusCode: string;
    failCount: number;
    timeSlot: "MORNING" | "AFTERNOON" | "NIGHT";
  };
  
  type Wallet = {
    availableBalance: number;
    currentBalance: number;
    tierId: string;
    type: "CONSUMER" | string;
    walletNumber: string;
    autoTopupDetails: AutoTopupDetails | null;
  };
  
  type Block = {
    blockReason: string;
  };
  
  // Main Member Type
  export type FamilyMember = {
    consumerId: string;
    email: string | null;
    incomeRange: string | null;
  
    isIdAboutToExpire?: boolean;
    isIdExpired: boolean;
    isIdValidated: boolean;
    isKYCValid: boolean;
  
    jobCategory: string | null;
    kycDate: string | null;
  
    mobileNumber: string;
  
    isKYCAboutToExpire?: boolean;
    isIdRenewalEnabled?: boolean;
  
    numberOfDaysBeforeIdExpiry?: number;
    numberOfDaysBeforeKYCExpiry?: number;
  
    nameAr: Name;
    nameEn: Name;
  
    profilePicture: string | null;
  
    showName: boolean;
    showProfilePicture: boolean;
  
    status: "ACTIVE" | "INACTIVE" | "BLOCKED" | string;
  
    notifyFamilyHead: boolean | null;
  
    wallets: Wallet[];
  
    blocks?: Block[];
  
    freezed: boolean;
  
    // dependent prospects have no wallet/mission access yet, unlike real family members
    isProspect?: boolean;
    creationDateAndTime?: string;
  };  