//@flow
import type {APIResponseType} from '../util/types';

export interface NotificationInterface {
  notificationRetained(
    req: NotificationRetainedReqType
  ): Promise<{body: NotificationRetainedResType} & APIResponseType>;

  notificationManage(
    req: NotificationManageReqType
  ): Promise<{body: NotificationManageResType} & APIResponseType>;

  notificationTokenManage(
    req: NotificationTokenManageReqType
  ): Promise<{body: NotificationTokenManageResType} & APIResponseType>;
  notificationMessageStatus(
    req: NotificationMessageStatusReqType
  ): Promise<{body: NotificationMessageStatusResType} & APIResponseType>;
}

export type NotificationRetainedReqType = {
  notificationMethod: string;
  offset?: number;
  limit?: number;
  relationType: string;
  relationValue: string;
  includeReadMessages?: boolean;
  includeDeletedMessages?: boolean;
  readMessagesFlg?: string;
};

export type NotificationRetainedResType = {
  transactionsCountDetails: {
    recordsCount: number;
    returnedRecords: number;
  };
  retainedMessagesList: {
    title: string;
    data: {
      messageId: string;
      notificationMethod: string;
      messageHeader: string;
      messageBody: string;
      parametersList: {parameterCode: string; parameterValue: string}[];
      readMessageFlg: boolean;
      deletedMessageFlg: boolean;
      receivedDate: string;
      timeFormat: string;
      eventCode: string;
    }[];
  }[];
};

export type NotificationManageReqType = {
  functionId?: string;
  messageId?: string;
  messageReadFlag?: boolean;
  messageDeletedFlag?: boolean;
  mode?: string;
};

export type NotificationManageResType = {};

export type NotificationTokenManageReqType = {
  pushNotificationToken: string;
};

export type NotificationTokenManageResType = {};

export type NotificationMessageStatusReqType = {
  NotificationMsgId: string;
  NotificationMsgDeliveryStatus: string;
};

export type NotificationMessageStatusResType = {};

export type PromotionsRetainedReqType = {
  offset?: number;
  limit?: number;
};

export type PromotionsRetainedResType = {
  transactionsCountDetails: {
    recordsCount: number;
    returnedRecords: number;
  };
  promotionalMessagesList: {
    messageId: string;
    notificationMethod: string;
    messageHeader: string;
    messageBody: string;
    readMessageFlg: string;
    deletedMessageFlg: string;
    receivedDate: string;
  };
};

export type PromotionsManageReqType = {
  timeStamp: string;
};
