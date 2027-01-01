// @flow
import type {APIResponseType} from '../util/types';

export interface BlockedNavInterface {
  getBlockedNavList(
    req: GetBlockedNavListReqType
  ): Promise<{body: GetBlockedNavListResType} & APIResponseType>;

  getBlockedItemsList(
    req: GetBlockedItemsListReqType
  ): Promise<{body: GetBlockedItemsListResType} & APIResponseType>;
}

export type GetBlockedNavListReqType = {
  channelId: string,
  functionId: string,
};

export type GetBlockedNavListResType = {};

export type GetBlockedItemsListReqType = {
  channelId: string,
  disabledTypes: any,
};

export type GetBlockedItemsListResType = {};
