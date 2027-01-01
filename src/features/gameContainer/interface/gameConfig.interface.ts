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

export interface ITermsAndConditions {
  ar: string;
  en: string;
}
export interface IHowToPlayInstructionList {
  instructions: IHowToPlayInstruction[];
}

export interface IHowToPlayInstruction {
  title: string;
  instructions: IInstruction[];
}

export interface IInstruction {
  iconUrl: string;
  title: string;
  subtitle: string;
}

export interface IMoreLive {
  pageKey: string;
  priority: number;
  live: number;
  name: string;
  label: string;
  successScreen: string[];
  endpoints: string[];
}

export interface ISoundItem {
  url: string;
  loop?: boolean;
  volume?: number;
}

export interface ISounds {
  [key: string]: ISoundItem;
}

export interface IAssets {
  moreLivesBanner: IAssetItem;
  rewardsScreenCover: IAssetItem;
  sheepFace: IAssetItem;
  scoreScreenMainImage: IAssetItem;
  crown: IAssetItem;
}

export interface IAssetItem {
  type: string;
  w: number;
  h: number;
  url: IUrls;
}

export interface IUrls {
  ar?: string;
  en: string;
}
export type EndAPIs = string[];
