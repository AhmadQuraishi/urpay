// @flow

import type {APIHeaderType, APIResponseType} from '../util/types';
import BlockedNavMapping from './blockedNav.mapping';

import {CallAPITypes} from 'urpay/types';

class BlockedNav extends BlockedNavMapping {
  CallAPI: CallAPITypes;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  //get the list to show/hide digital products
  async getBlockedNavList(req: any): any {
    const FUNCTION_URL = 'blocked-pages/getBlocked';
    const requestData = this.getBlockedNavListReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI_BLOCKED,
        },

        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getBlockedNavListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  //get the list to control blocked/unblocked/blocked-with-message items
  // async getBlockedItemsList(req: any): any {
  //   const FUNCTION_URL = 'blocked-pages/getBlockedItems';
  //   const requestData = this.getBlockedItemsListReq(req);
  //   const msgRqHdr: APIHeaderType = {};
  //   try {
  //     const response = await this.CallAPI(
  //       'get',
  //       {
  //         url: FUNCTION_URL,
  //         type: this.CONSTANTS.API_URL_TYPES.STRAPI_BLOCKED,
  //       },

  //       {},
  //       msgRqHdr,
  //       requestData,
  //     );
  //     return Promise.resolve(this.getBlockedItemsListRes(response));
  //   } catch (e) {
  //     return Promise.reject(e);
  //   }
  // }
}

export default BlockedNav;
