//@flow
import type {APIResponseType} from '../util/types';

export interface NotificationInterface {
    notificationRetained(req: NotificationRetainedReqType): Promise<{ body: NotificationRetainedResType } & APIResponseType>,

    notificationManage(req: NotificationManageReqType): Promise<{ body: NotificationManageResType } & APIResponseType>,

    notificationTokenManage(req: NotificationTokenManageReqType): Promise<{ body: NotificationTokenManageResType } & APIResponseType>,

    notificationTokenUpdate(req: NotificationTokenUpdateReqType): Promise<{ body: NotificationTokenUpdateResType } & APIResponseType>,
}

export type NotificationRetainedReqType = {
    notificationMethod: string,
    offset: number,
    limit: number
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
    userId: string,
    pushNotificationToken: string
}

export type NotificationTokenManageResType = {}

export type NotificationTokenUpdateReqType = {
    userId: string,
    pushNotificationToken: string
}

export type NotificationTokenUpdateResType = {}
