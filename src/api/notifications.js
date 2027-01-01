//@flow
import type {APIHeaderType, APIResponseType} from '../util/types';
import NotificationMapping from './notifications.mapping';
import type {
  NotificationManageReqType,
  NotificationMessageStatusReqType,
  NotificationRetainedReqType,
  NotificationTokenManageReqType,
  PromotionsRetainedReqType,
  PromotionsRetainedResType,
  PromotionsManageReqType,
  PromotionsManageResType,
} from './notifications.types';
import {Util} from 'urpay/utils';
import type {APIConstantsInterface} from './_constants.types';

import {CallAPITypes} from 'urpay/types';

class Notification extends NotificationMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async notificationRetained(req: NotificationRetainedReqType): any {
    const FUNCTION_URL = 'v1/notifications/retained-messages';
    const requestData = this.notificationRetainedReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NOTIFICATIONS,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.notificationRetainedRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async notificationManage(req: NotificationManageReqType): any {
    const FUNCTION_URL = 'v1/notifications/retained-message-manage';
    const requestData = this.notificationManageReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NOTIFICATIONS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.notificationManageRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async notificationTokenManage(req: NotificationTokenManageReqType): any {
    const FUNCTION_URL = 'v1/notifications/notification-token-manage';
    const requestData = this.notificationTokenManageReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NOTIFICATIONS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.notificationTokenManageRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async notificationMessageStatus(req: NotificationMessageStatusReqType): any {
    const FUNCTION_URL =
      'v1/notifications/notification-message-delivery-status';
    const requestData = this.notificationMessageStatusReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NOTIFICATIONS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.notificationMessageStatusRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async promotionsRetained(req: NotificationRetainedReqType): any {
    const FUNCTION_URL = 'v1/notifications/promotional-messages';
    const requestData = this.promotionsRetainedReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NOTIFICATIONS,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.promotionsRetainedRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async promotionsManage(req: PromotionsManageReqType): any {
    const FUNCTION_URL = 'v1/notifications/promotions-manage';
    const requestData = this.promotionsManageReq(req);

    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NOTIFICATIONS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Notification;
