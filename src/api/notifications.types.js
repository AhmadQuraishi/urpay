//@flow
import type {APIResponseType} from '../util/types';

export interface NotificationInterface {
    notificationRetained(req: NotificationRetainedReqType): Promise<{ body: NotificationRetainedResType } & APIResponseType>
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

}


export type NotificationManageReqType = {
    functionId: 0001,
    messageId: 123456,
    messageReadFlag: N,
    messageDeletedFlag: N,
    messageSnoozedFlag: N,
    userAction: userAction,
    notificationMethod: FinTech
}

export type NotificationManageResType = {
    transactionsCountDetails: {
        recordsCount: number,
        returnedRecords: number
    },
    retainedMessagesList: {
        messageId: string,
        notificationMethod: string,
        messageHeader: string,
        messageBody: string,
        parametersList: { parameterCode: string, parameterValue: string }[],
        readMessageFlg: boolean,
        deletedMessageFlg: boolean,
        receivedDate: string,
        eventCode: string,
    }[]

}
