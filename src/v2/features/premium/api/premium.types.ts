import type {APIResponseT} from 'src/api/index.types';

export interface PremiumInterface {
  getPremiumPeriods(
    req: PremiumPeriodsReqType
  ): APIResponseT<PremiumPeriodsResType>;

  validatePremium(
    req: PremiumValidateReqType
  ): APIResponseT<PremiumValidateResType>;

  updatePremiumStatus(
    req: PremiumUpdateStatusReqType
  ): APIResponseT<PremiumUpdateStatusResType>;

  updatePremiumPlan(
    req: PremiumUpdatePlanReqType
  ): APIResponseT<PremiumUpdatePlanResType>;

  getPremiumSubscriptions(
    req: PremiumSubscriptionsReqType
  ): APIResponseT<PremiumSubscriptionsResType>;

  confirmPremiumSubscriptions(
    req: PremiumConfirmReqType
  ): APIResponseT<PremiumConfirmResType>;
}

export type PremiumPeriodsReqType = {
  limit: number;
  offset: number;
};

export type PremiumPeriodType = {
  descriptionAr: string;
  descriptionEn: string;
  durationInMonth: number;
  originalPriceAmount: number;
  originalPriceWithVatAmount: number;
  periodCode: string;
};

export type PremiumPeriodsResType = {
  periods: Array<PremiumPeriodType>;
};

export type PremiumValidateReqType = {
  periodCode: string;
};

export type PremiumValidateResType = {
  discountedPriceAmount: number;
  discountedPriceWithVatAmount: number;
  isEligible: boolean;
  originalPriceAmount: number;
  originalPriceWithVatAmount: number;
  newSignatureCardFlag: boolean;
};

export type PremiumUpdateStatusReqType = {
  enabledFlag: boolean;
};

export type PremiumUpdateStatusResType = {};

export type PremiumUpdatePlanReqType = {
  periodCode: string;
};

export type PremiumUpdatePlanResType = {};

export type PremiumSubscriptionsReqType = {};

export type PremiumSubscriptionsResType = {
  NextCycleDate: string;
  periodCode: string;
  amount: {
    currency: string;
    value: number;
  };
  autoRenewal: boolean;
  descriptionAR: string;
  descriptionEN: string;
};

export type PremiumConfirmReqType = {
  periodCode: string;
  cardPin: string;
};

export type PremiumConfirmResType = {};
