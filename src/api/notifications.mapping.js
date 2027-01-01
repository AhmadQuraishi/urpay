//@flow
import _ from 'lodash';
import moment from 'moment';
import type {
  NotificationManageReqType,
  NotificationManageResType,
  NotificationMessageStatusReqType,
  NotificationRetainedReqType,
  NotificationRetainedResType,
  NotificationTokenManageReqType,
  PromotionsManageReqType,
  PromotionsRetainedResType,
} from './notifications.types';
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {InitiateCardTopUpResType} from './payments.types';
import {Util} from 'urpay/utils';

class NotificationMapping {
  validate: (res: APIResponseStructureType) => any;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  notificationRetainedReq(req: NotificationRetainedReqType): any {
    return {
      notificationMethod: req.notificationMethod,
      offset: req.offset,
      limit: req.limit,
      readMessagesFlg: req.includeReadMessages,
      deletedMessagesFlg: req.includeDeletedMessages,
      relationType: req.relationType,
      relationValue: req.relationValue,
    };
  }

  notificationRetainedRes(
    res: any
  ): {body: NotificationRetainedResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    const localMoment = moment();
    localMoment.local('en');
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    const list = body.retainedMessagesList.map((item) => {
      let payloadType = null;
      let payloadId = null;

      if (item?.payloadList?.length) {
        const payloadTypeResult = _.find(item.payloadList, {
          payloadCode: 'Action',
        });
        payloadType = payloadTypeResult?.payloadValue;
        const payloadIdResult = _.find(
          item.payloadList,
          (x) => x.payloadCode !== 'Action'
        );
        payloadId = payloadIdResult?.payloadValue;
      }
      return {
        _id: item.messageId,
        messageId: item.messageId,
        notificationMethod: item.notificationMethod,
        messageHeader: item.messageHeader,
        messageBody: item.messageBody,
        parametersList: item.parametersList?.map((x) => ({
          parameterCode: x.parameterCode,
          parameterValue: x.parameterValue,
        })),
        readMessageFlg: item.readMessageFlg,
        deletedMessageFlg: item.deletedMessageFlg,
        receivedDate: moment(item.receivedDate),
        timeFormat: Util.Functions.FormatDateRelativeToToday(item.receivedDate),
        // moment().diff(item.receivedDate, 'days') > 0
        //   ? moment(item.receivedDate).format('HH:mm A')
        //   : moment(item.receivedDate).fromNow(),
        date: moment(item.receivedDate).format('MM.DD.YYYY'),
        eventCode: item.eventCode,
        payload: {
          type: payloadType,
          id: payloadId,
        },
      };
    });

    return {
      withError: false,
      body: {
        transactionsCountDetails: {
          recordsCount: body.recordsPagination.matchedRecords,
          returnedRecords: body.recordsPagination.returnedRecords,
        },
        retainedMessagesList: list,
      },
    };
  }

  notificationManageReq(req: NotificationManageReqType): any {
    return {
      messageId: req.messageId,
      messageReadFlag:
        req.messageReadFlag !== undefined
          ? req.messageReadFlag === true
            ? 'Y'
            : 'N'
          : undefined,
      messageDeletedFlag:
        req.messageDeletedFlag !== undefined
          ? req.messageDeletedFlag === true
            ? 'Y'
            : 'N'
          : undefined,
      mode: req.mode,
    };
  }

  notificationManageRes(res): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {},
    };
  }

  notificationTokenManageReq(req: NotificationTokenManageReqType): any {
    return {
      pushNotificationToken: req.pushNotificationToken,
    };
  }

  notificationTokenManageRes(res: *): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {},
    };
  }

  notificationMessageStatusReq(req: NotificationMessageStatusReqType): any {
    return {
      NotificationMsgId: req.NotificationMsgId,
      NotificationMsgDeliveryStatus: req.NotificationMsgDeliveryStatus,
    };
  }

  notificationMessageStatusRes(res: *): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {},
    };
  }

  promotionsRetainedReq(req: NotificationRetainedReqType): any {
    return {
      offset: req.offset,
      limit: req.limit,
    };
  }

  promotionsRetainedRes(
    res: any
  ): {body: PromotionsRetainedResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    const localMoment = moment();
    localMoment.local('en');
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        transactionsCountDetails: {
          recordsCount: body.recordsPagination.matchedRecords,
          returnedRecords: body.recordsPagination.returnedRecords,
        },
        promotionalMessagesList: body.promotionalMessagesList,
      },
    };
  }

  promotionsManageReq(req: PromotionsManageReqType): any {
    return {
      timeStamp: req.timeStamp,
    };
  }
}

export default NotificationMapping;
