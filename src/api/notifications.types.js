//@flow
import type {APIResponseType} from '../util/types';

export interface NotificationInterface {
    notificationRetained(req: NotificationRetainedReqType): Promise<{ body: NotificationRetainedResType } & APIResponseType>
}

export type NotificationRetainedReqType = {
    notificationMethod: "SMS" | "EMAIL",
    offset: number,
    limit: number
}

export type NotificationRetainedResType = {
    recordsPagination: {
        matchedRecords: number,
        returnedRecords: number
    },
    retainedMessagesList: any

}
