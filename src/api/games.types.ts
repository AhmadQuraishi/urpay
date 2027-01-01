// @flow

import {APIResponseType} from 'src/util/types';

export interface GamesInterface {
  generateVouchers(
    req: GenerateVoucherReq
  ): Promise<{body: any} & APIResponseType>;

  rewardsEligibility(
    req: GetEligibilityReq
  ): Promise<{body: any} & APIResponseType>;

  updateRewardStatus(
    req: UpdateRewardStatusReq
  ): Promise<{body: any} & APIResponseType>;
}

export type GenerateVoucherReq = {
  walletNumber: string;
  campaignId: string;
  transactionId: string;
  deliveryOption: 'WILL_CALL' | 'BANK_DEPOSIT' | 'DIRECT_TO_ACCT';
  // destinationCountry: string;
  // mto: string;
  // transactionAmount: number;
  // transactionDate: Date;
};

export type GetEligibilityReq = {
  deliveryOption: string;
  countryIsoCode: string;
  mto: string;
  transactionAmount: number;
  transactionDate?: string;
};

export type UpdateRewardStatusReq = {
  redemptionStatus: string;
  transactionId: string;
};
