//@flow

import getTestId from 'urpay/utils/getTestId';
import type {APIResponseType} from '../../../util/types';

export interface EidAlFitrGameInterface {
  validateEidGameEligibility(
    req: ValidateEidGameEligibilityReqType
  ): Promise<{body: ValidateEidGameEligibilityResType} & APIResponseType>;

  executeEidGame(
    req: ExecuteEidGameReqType
  ): Promise<{body: ExecuteEidGameResType} & APIResponseType>;
}

export type ValidateEidGameEligibilityReqType = {
  transactionRequestType: 'EID_GAME_PRIZE',
  walletNumber: string,
};

export type ValidateEidGameEligibilityResType = {
  isBudgetConsumed: boolean,
  isTargetWalletEligible: boolean,
};

export type ExecuteEidGameReqType = {
  transactionRequestType: 'EID_GAME_PRIZE',
  walletNumber: string,
};

export type ExecuteEidGameResType = {
  transactionDateAndTime: string,
  transactionReferenceId: string,
  transactionStatus: 'Initiated' | 'Failed' | 'Executed',
  prizeAmount: {
    value: number,
    currency: string,
  },
};
