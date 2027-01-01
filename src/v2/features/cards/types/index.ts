export type CardType = 'DIGITAL' | 'PHYSICAL';

export interface Gradient {
  start: string;
  end: string;
}

export interface CardImages {
  cardUrl: string;
  cardUrlBLUE: string;
  cardUrlPINK: string;
  benefitsUrl: string;
  issuanceFGUrl: string;
  postIssuanceUrl?: string;
}

export interface CardBenefit {
  title: string;
  description: string;
  icon: string;
}

export interface IssuanceOption {
  colors: {
    default: string;
    light: string;
  };
  label: string;
  value: string;
  image: string;
}

export interface CardConfig {
  id: string;
  code: string;
  pageKey: string;

  name: string;
  title: string;
  message: string;

  type?: 'VISA' | 'MADA' | 'BRACELET';
  cardDesign?: string;

  priority: number;
  enabled: boolean;
  isEligible: boolean;

  supportedCardTypes: CardType[];

  backgorundGradient: Gradient;
  backgorundGradientBLUE?: Gradient;
  backgorundGradientPINK?: Gradient;

  images: CardImages;

  benefits: CardBenefit[];

  issuanceOptions?: IssuanceOption[];
}

export interface CardsConfigT {
  [key: string]: CardConfig;
}
