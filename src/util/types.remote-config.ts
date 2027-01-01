import type { LabelTranslationType } from 'src/v2/components/atoms/text';

export type VCashServiceId =
  | 'INTERNATIONAL_TRANSFER'
  | 'STORE'
  | 'SADAD'
  | 'SALARIES';

export type VCashServiceConfigT = {
  id: string;
  labelKey: string;
  resetLabelKey: string;
  descriptionKey: string;
  iconName: string;
  enabled: boolean;
  mtos?: Partial<
    Record<'WU' | 'MoneyGram' | 'H2H' | 'TransFast' | 'Ria',
      { enabled: boolean }>
  >;
  destination: {
    name: string;
    params?: Record<string, unknown>;
  };
  requiresNationalAddress?: boolean;
};

export type VCashRuleConfigT = {
  id: string;
  iconName: string;
  title: LabelTranslationType;
  description: LabelTranslationType;
};

export type VCashConfigT = {
  serviceIds: Record<VCashServiceId, string>;
  services: Record<VCashServiceId, VCashServiceConfigT>;
  rules: VCashRuleConfigT[];
};

type WithCardUrl<T extends string> = {
  [K in T as `cardUrl${K}`]: string;
};

export type CardImagesConfigT = {
  cardUrl: string;
  benefitsUrl: string;
  issuanceFGUrl: string;
  issuanceBGUrl: string;
  cardUrlDisabled: string;
} & WithCardUrl<'PINK' | 'BLUE'>;

export type CardConfigV2T = {
  images: CardImagesConfigT;
  icons: {
    bottomRightIcon: string;
    topLeftIcon: string;
    topRightIcon: string;
  };
  backgorundGradient?: {
    start: string;
    end: string;
  };
  enabled: boolean;
  priority: number;
  title: string;
  message: string;
  benefits: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  supportedCardTypes: string[];
  issuanceOptions: Array<{
    colors: {
      default: string;
      light: string;
    };
    label: string;
    value: string;
    image: string;
  }>;
};

export type CardsConfigT = {
  [key: string]: CardConfigV2T;
};

export type CardConfigT = {
  code: string;
  name: string;
  priority: number;
  type: 'VISA' | 'MADA' | 'BRACELET';
  title: string;
  message: string;
  benefits: {
    title: string;
    description: string;
  };
  issuanceOptions?: {
    label: string;
    colors: { default: string; light: string };
    value: string;
    image: string;
  }[];
  images: CardImagesConfigT;
};

export type SadadConfigT = {
  logoUrl: string;
};

export type PremiumConfigT = {
  benefits: {
    string: { key: string; withIcon?: boolean }[];
  };
};

export type PremiumConfigV2T = {
  benefits: {
    header: string;
    list: {
      title: string;
      description: string;
      icon: string;
      imageUri: string;
    }[];
  }[];
  onboarding: {
    title: string;
    description: string;
    imageUri?: string;
    lottieUri?: string;
  }[];
};

export type LanguageT = {
  code: String;
  name: String;
  isRTL: Boolean;
  iconUrl: string;
  isNotification: Boolean;
};

export type SPayConfig = {
  issuerName: string;
  serviceId: string;
};

export type AutoTopupConfig = {
  preAuthAmount: number;
  checkMinAmount: boolean;
};

export type hiveConfig = {
  username: string;
  password: string;
  frequencyCapping: {
    duration: string;
    value: number;
  };
};

export type ThemeConfig = {
  version: number;
  appIconName?: string;
};

export type TopUpSuggestionsConfig = {
  topupSuggestions: string[];
};

export type CountryItem = {
  code: string;
  name_en: string;
  name_ar: string;
};
export type CashOutConfig = {
  amountMultiple: number;
};
export type TakafulMotorUrls = {
  ar: string;
  en: string;
};

export interface ISuggestionsConfig {
  topupSuggestions: string[];
  localSuggestions: string[];
  InternationalSuggestions: string[];
  defaultSuggestions: string[];
}

export interface ILanguageUrls {
  ar: string;
  en: string;
}

export interface IInterstitialAd {
  timeFrameInHour: number;
}

export interface IMusanedSchedulePayment {
  maxPeriodInMonths: number;
  minPeriodInMonths: number;
}

export interface IHelpAndSupport {
  descriptionLength: number;
  telFromSaudi: string;
  telFromOtherCountries: string;
  suggestionClassificationCode: string;
  contactEmail: string;
}

export interface IEmkanTermsAndConditions {
  advanceSalary: ILanguageUrls;
}

export interface IEmkan {
  termsAndConditions: IEmkanTermsAndConditions;
}

export interface IGeneralConfig extends ISuggestionsConfig {
  takafulMotorUrls: ILanguageUrls;
  interstitialAd: IInterstitialAd;
  musanedBulkLimit: number;
  musanedSchedulePayment: IMusanedSchedulePayment;
  helpAndSupport: IHelpAndSupport;
  alreadyAdded: string;
  emkan: IEmkan;
  blockedApiPatterns: string[];
  cardsDashboard: ICardsDashboardConfig;
  isXResponseSignatureEnabled: boolean;
}
export type AdvanceSalaryUrls = {
  ar: string;
  en: string;
};
export type TakafulMotorConfig = {
  tutorial: {
    title: string;
    image: {
      en: string;
      ar: string;
    };
  }[];
};

export type TakafulTravelPlan = {
  id: number;
  title: string;
  color: string;
  benefits: string[];
};

export type TakafulTravelConfig = {
  packageType: string;
  planType: string;
  productId: string;
  plan: { [key: string]: TakafulTravelPlan };
  tripTypeId: {
    oneTrip: string;
    oneYear: string;
    twoYear: string;
    default: string;
  };
};

export interface ICardsDashboardConfig {
  detailsModalTimerInSec: number;
}
