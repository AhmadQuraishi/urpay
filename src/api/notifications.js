//@flow
import type {APIHeaderType, APIResponseType} from '../util/types';
import NotificationMapping from './notifications.mapping';
import type {
    NotificationManageReqType,
    NotificationRetainedReqType,
    NotificationTokenManageReqType,
} from './notifications.types';
import {Util} from '../util';
import type {APIConstantsInterface} from './_constants.types';


class Notification extends NotificationMapping {

    CallAPI: any;
    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }

    async notificationRetained(req: NotificationRetainedReqType): any {
        const FUNCTION_URL = `v1/notifications/retained-messages`;
        const requestData = this.notificationRetainedReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.NOTIFICATIONS,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.notificationRetainedRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async notificationManage(req: NotificationManageReqType): any {
        const FUNCTION_URL = `v1/notifications/retained-message-manage`;
        const requestData = this.notificationManageReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.NOTIFICATIONS,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.notificationManageRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async notificationTokenManage(req: NotificationTokenManageReqType): any {
        const FUNCTION_URL = `v1/notifications/notification-token-manage`;
        const requestData = this.notificationTokenManageReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.NOTIFICATIONS,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.notificationTokenManageRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async notificationTokenUpdate(req: NotificationTokenManageReqType): any {
        const FUNCTION_URL = `v1/notifications/notification-token/update`;
        const requestData = this.notificationTokenUpdateReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.NOTIFICATIONS,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.notificationTokenUpdateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }
}

export default Notification;
