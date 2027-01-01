//@flow

import type {APIResponseT} from '../../../api/index.types.ts';
import type {
  APIResponseStructureType,
  APIResponseType,
} from '../../../util/types';
import type {
  ExecuteEidGameReqType,
  ExecuteEidGameResType,
  ValidateEidGameEligibilityReqType,
  ValidateEidGameEligibilityResType,
} from './eidAlFitrGame.types';

class EidAlFitrGameMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  validateEidGameEligibilityReq(
    req: ValidateEidGameEligibilityReqType
  ): ValidateEidGameEligibilityReqType {
    const data: ValidateEidGameEligibilityReqType = {
      transactionRequestType: req.transactionRequestType,
      walletNumber: req.walletNumber,
    };
    return data;
  }

  executeEidGameReq(req: ExecuteEidGameReqType): ExecuteEidGameReqType {
    const data: ExecuteEidGameReqType = {
      transactionRequestType: 'EID_GAME_PRIZE',
      walletNumber: req.walletNumber,
    };
    return data;
  }

  executeEidGameRes(res: any): {body: ExecuteEidGameResType} | APIResponseType {
    const header = res.header;
    const body: ExecuteEidGameResType = res.data;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      body: {
        transactionDateAndTime: body.transactionDateAndTime,
        transactionReferenceId: body.transactionReferenceId,
        transactionStatus: body.transactionStatus,
        prizeAmount: body.prizeAmount,
      },
    };
  }

  validateEidGameEligibilityRes(
    res: any
  ): {body: ValidateEidGameEligibilityResType} | APIResponseType {
    const header = res.header;
    const body: ValidateEidGameEligibilityResType = res.body;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      body: {
        isBudgetConsumed: body.isBudgetConsumed,
        isTargetWalletEligible: body.isTargetWalletEligible,
      },
    };
  }
}
export default EidAlFitrGameMapping;
