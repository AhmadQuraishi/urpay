export type Offer = {
  id: string;
  merchantName: string;
  description: string;
  shortDescription: string;
  backgroundUrl: string;
  logoUrl: string;
  offerType: 'ecom' | 'physical';
  offerCategory?: 'urpay' | string;
  bodyText: string;
  to: string;
  howToRedeem: string;
  termsAndCondition: string;
};
