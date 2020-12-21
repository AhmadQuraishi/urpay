//@flow
import type {APIHeaderType, APIResponseType} from "../util/types";
import NotificationMapping from "./notifications.mapping";
import type {NotificationRetainedReqType} from "./notifications.types";



class Notification extends NotificationMapping {

    CallAPI: any;

    constructor(validationFunction: any, callAPI: any): any {
        super(validationFunction);
        this.CallAPI = callAPI;
    }

    async notificationRetained(req: NotificationRetainedReqType) : any {
        const FUNCTION_URL = `v1/wallets/notification/top-up/confirm`;
        console.log("we start now ")
        const requestData = this.notificationRetainedReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('get', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.notificationRetainedRes(response));
        }
        catch (e) {
            return Promise.reject(e);
        }
    }
}

export default Notification
