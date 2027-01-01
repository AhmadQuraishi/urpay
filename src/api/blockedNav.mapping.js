// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import {
  GetSelaQRListReqType,
  GetSelaQRListResType,
  UpdateSelaQRReqType,
  UpdateSelaQRResType,
  AddSelaQRReqType,
  AddSelaQRResType,
  ValidateWalletToSelaTransferReqType,
  ValidateWalletToSelaTransferResType,
  ExecuteWalletToSelaTransferResType,
  ExecuteWalletToSelaTransferReqType,
  DeleteSelaQRReqType,
  DeleteSelaQRResType,
  GetSelaQRDetailsReqType,
  GetSelaQRDetailsResType,
} from './sela.types';
import type {
  GetBlockedItemsListReqType,
  GetBlockedItemsListResType,
  GetBlockedNavListResType,
} from './blockedNav.types';
class BlockedNavMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getBlockedNavListReq(req) {
    return {
      channelId: req.channelId,
      functionId: req.functionId,
    };
  }

  getBlockedNavListRes(
    res: any
  ): {body: GetBlockedNavListResType | null} & APIResponseType {
    return {
      res,
    };
  }

  getBlockedItemsListReq(req) {
    return {
      channelId: req.channelId,
      disabledTypes: req.disabledTypes,
    };
  }

  getBlockedItemsListRes(
    res: any
  ): {body: GetBlockedItemsListResType | null} & APIResponseType {
    return {
      res,
    };
  }
}

export default BlockedNavMapping;
