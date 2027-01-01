// ─── Game Config Interfaces ─────────────────────────────────────────────────

export interface IUrls {
  ar?: string;
  en: string;
}

export interface IAssetItem {
  type: string;
  w: number;
  h: number;
  url: IUrls;
}

export interface IAssets {
  moreLivesBanner: IAssetItem;
  rewardsScreenCover: IAssetItem;
  sheepFace: IAssetItem;
  scoreScreenMainImage: IAssetItem;
  crown: IAssetItem;
  raysBackground?: IAssetItem;
  raysShifftedBackground?: IAssetItem;
}

export interface ISounds {
  wolf: string;
  sheep: string;
  sheep_background: string;
}

export interface IMoreLive {
  pageKey: string;
  priority: number;
  live: number;
  name: string;
  label: string;
  successScreen: string[];
  endpoints: any[];
}

export interface IInstruction {
  iconUrl: string;
  title: string;
  subtitle: string;
}

export interface IHowToPlayInstruction {
  title: string;
  instructions: IInstruction[];
}

export interface IHowToPlayInstructionList {
  instructions: IHowToPlayInstruction[];
}

export interface ITermsAndConditions {
  ar: string;
  en: string;
}

export interface IHowToPlay {
  header: string;
  backgrundImage: string;
  forgroundNotStartedImage: string;
  forgroundStartedImage: string;
  title: string;
  description: string;
  termsAndConditionsUrl: ITermsAndConditions;
  instructions: IHowToPlayInstructionList;
  scoreBackgrundImage: string;
}

export interface IGameConfig {
  id: number;
  gameUrl: string;
  sounds: ISounds;
  howToPlay: IHowToPlay;
  moreLives: IMoreLive[];
  assets: IAssets;
  initialTrials: number;
  playAfterWinningInHours: number;
  startDate: string;
  endDate: string;
  maxScore: number;
  status: 'notStarted' | 'paused' | 'running' | 'ended';
  maxUsedAttempts: number;
  limitLeaderBoardNumber?: number;
  transactionType?: string;
  raysBackground?: IAssetItem;
  raysShifftedBackground?: IAssetItem;
}

export type LeaderboardUserType = {
  numberOfSteps: number;
  kilometersWalked: number;
  caloriesBurned: number;
  currentRank: number;
  score?: number;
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
  score?: number;
  remainingAttempts?: number;
  isEligible?: boolean;
  usedAttempts?: number;
};

export type EligibilityResType = {
  isEligible: boolean;
  remainingAttempts: number;
  usedAttempts: number;
};

export type PostWalkingDataReqType = {
  score: number;
  numberOfSteps?: number;
  kilometersWalked?: number;
  caloriesBurned?: number;
};

export type PostWalkingDataResType = {
  score: number;
  remainingAttempts: number;
  isEligible: boolean;
  usedAttempts: number;
  withError?: boolean;
  errorCode?: string;
};

export type AddAttemptsReqType = {
  transactionReferenceNumber: string;
};
