//@flow
import _ from 'lodash';
import moment from 'moment';
import type {
    NotificationManageReqType, NotificationManageResType,
    NotificationRetainedReqType,
    NotificationRetainedResType, NotificationTokenManageReqType,
} from './notifications.types';
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {InitiateCardTopUpResType} from './payments.types';
import {Util} from '../util';

class NotificationMapping {
    validate: (res: APIResponseStructureType)=>any;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }

    notificationRetainedReq(req: NotificationRetainedReqType): any {
        return ({
            notificationMethod: req.notificationMethod,
            offset: req.offset,
            limit: req.limit,
        });
    }

    notificationRetainedRes(res: any): { body: NotificationRetainedResType } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        const list = body.retainedMessagesList.map(item => ({
            messageId: item.messageId,
            notificationMethod: item.notificationMethod,
            messageHeader: item.messageHeader,
            messageBody: item.messageBody,
            parametersList: item.parametersList.map(x => ({
                parameterCode: x.parameterCode,
                parameterValue: x.parameterValue,
            })),
            readMessageFlg: item.readMessageFlg,
            deletedMessageFlg: item.deletedMessageFlg,
            receivedDate: moment(item.receivedDate),
            timeFormat: moment().diff(item.receivedDate, 'days') > 0 ? moment(item.receivedDate).format('HH:mm A') : moment(item.receivedDate).fromNow(),
            eventCode: item.eventCode,
        }));

        //group list by date only
        const retainedMessagesList = (_.groupBy(list, function (o) {
            return o.receivedDate.format('l');
        }));
        //sort list by date
        const myArray = Object.keys(retainedMessagesList).sort((a, b) => {
            const newA = moment(a);
            const newB = moment(b);
            return (newB.unix() - newA.unix());
        });
        //format date and return it as title
        const finalNotification = myArray.map((element) => {
            const formattedDate = Util.Functions.FormatDateRelativeToToday(element);
            return ({title: formattedDate, data: retainedMessagesList[element]});
        });

        return (
            {
                withError: false,
                body: {
                    transactionsCountDetails: {
                        recordsCount: body.recordsPagination.matchedRecords,
                        returnedRecords: body.recordsPagination.returnedRecords,
                    },
                    retainedMessagesList: finalNotification,
                },
            }
        );
    }


    notificationManageReq(req: NotificationManageReqType): any {
        return ({
            functionId: req.functionId,
            messageId: req.messageId,
            messageReadFlag: req.messageReadFlag === true ? 'Y' : 'N',
            messageDeletedFlag: req.messageDeletedFlag === true ? 'Y' : 'N',
            messageSnoozedFlag: req.messageSnoozedFlag === true ? 'Y' : 'N',
            userAction: req.userAction,
            notificationMethod: 'FinTech',
        });
    }

    notificationManageRes(res): any {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }


        return (
            {
                withError: false,
                body: {},
            }
        );
    }

    notificationTokenManageReq(req: NotificationTokenManageReqType): any {
        return ({
            userId: req.userId,
            pushNotificationToken: req.pushNotificationToken,
        });
    }

    notificationTokenManageRes(res): any {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }


        return (
            {
                withError: false,
                body: {},
            }
        );
    }

    notificationTokenUpdateReq(req: NotificationTokenManageReqType): any {
        return ({
            userId: req.userId,
            pushNotificationToken: req.pushNotificationToken,
        });
    }

    notificationTokenUpdateRes(res): any {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }


        return (
            {
                withError: false,
                body: {},
            }
        );
    }

}


export default NotificationMapping;
