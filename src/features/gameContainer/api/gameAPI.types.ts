export type LeaderboardUserType = {
  numberOfSteps: number;
  kilometersWalked: number;
  caloriesBurned: number;
  currentRank: number;
  firstNameEn?: string;
  firstNameMaskedEn?: string;
  firstNameInitialEn?: string;
  lastNameEn?: string;
  lastNameMaskedEn?: string;
  lastNameInitialEn?: string;
  firstNameAr?: string;
  firstNameMaskedAr?: string;
  firstNameInitialAr?: string;
  lastNameAr?: string;
  lastNameMaskedAr?: string;
  lastNameInitialAr?: string;
  gender?: string;
};

export type UserDetailsType = {
  caloriesBurned: number;
  currentRank: number;
  kilometersWalked: number;
  numberOfSteps: number;
};
export type EligibilityResType = {
  isEligible: boolean;
  remainingAttempts: number;
  usedAttempts: number;
};
