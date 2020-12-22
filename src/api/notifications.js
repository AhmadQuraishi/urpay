//@flow
import type {APIHeaderType, APIResponseType} from '../util/types';
import NotificationMapping from './notifications.mapping';
import type {NotificationRetainedReqType} from './notifications.types';
import {Util} from '../util';


class Notification extends NotificationMapping {

    CallAPI: any;

    constructor(validationFunction: any, callAPI: any): any {
        super(validationFunction);
        this.CallAPI = callAPI;
    }

    async notificationRetained(req: NotificationRetainedReqType): any {
        const FUNCTION_URL = `v1/notifications/retained-messages`;
        const requestData = this.notificationRetainedReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: Util.Constants.API_URL_TYPES.NOTIFICATIONS,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.notificationRetainedRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }
}

export default Notification;
