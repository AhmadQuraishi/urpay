//@flow
import type {APIResponseType} from '../util/types';

export interface NotificationInterface {
    notificationRetained(req: NotificationRetainedReqType): Promise<{ body: NotificationRetainedResType } & APIResponseType>,

    notificationManage(req: NotificationManageReqType): Promise<{ body: NotificationManageResType } & APIResponseType>,

    notificationTokenManage(req: NotificationTokenManageReqType): Promise<{ body: NotificationTokenManageResType } & APIResponseType>,

}

export type NotificationRetainedReqType = {
    notificationMethod: string,
    offset?: number,
    limit?: number
    relationType: string,
    relationValue: string,
    includeReadMessages?: boolean,
    includeDeletedMessages?: boolean,
}

export type NotificationRetainedResType = {
    transactionsCountDetails: {
        recordsCount: number,
        returnedRecords: number
    },
    retainedMessagesList: {
        title: string,
        data: {
            messageId: string,
            notificationMethod: string,
            messageHeader: string,
            messageBody: string,
            parametersList: { parameterCode: string, parameterValue: string }[],
            readMessageFlg: boolean,
            deletedMessageFlg: boolean,
            receivedDate: string,
            timeFormat: string,
            eventCode: string,
        }[]
    }[]

}


export type NotificationManageReqType = {
    functionId?: string,
    messageId?: string,
    messageReadFlag?: boolean,
    messageDeletedFlag?: boolean,
    messageSnoozedFlag?: boolean,
    userAction?: string,
    notificationMethod?: string
}

export type NotificationManageResType = {}


export type NotificationTokenManageReqType = {
    pushNotificationToken: string
}

export type NotificationTokenManageResType = {}

