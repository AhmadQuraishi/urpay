//@flow
import _ from 'lodash';
import moment from 'moment';
import type {NotificationRetainedReqType, NotificationRetainedResType} from './notification.types';
import type {APIResponseStructureType} from '../util/types';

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

    notificationRetainedRes(res: NotificationRetainedResType): any {

        const retainedMessagesList = (_.groupBy(res.retainedMessagesList, function (o) {

            return moment(o.receivedDate).format('l');
        }));

        const myArray = Object.keys(retainedMessagesList).sort((a, b) => a.valueOf() - b.valueOf());

        const finalNotification = myArray.map((element) => {
            return ({title: element, data: retainedMessagesList[element]});
        });

        return (
            {
                withError: false,
                body: {
                    transactionsCount: body.transactionsCount,
                    retainedMessagesList: finalNotification,
                },
            }
        );
    }
}

export default NotificationMapping;
