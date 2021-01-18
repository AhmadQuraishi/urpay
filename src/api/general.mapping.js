// @flow

import type {ConsumerContactsFilterReqType, ConsumerContactsFilterResType} from './general.types';
import {MoneyRequestUpdateResType} from './moneyRequest.types';
import type {APIResponseType} from '../util/types';

class GeneralMapping {
    validate: (req: Object)=>*;

    constructor(validateFun) {
        this.validate = validateFun;
    }

    ConsumerContactsFilterReq(req: ConsumerContactsFilterReqType) {
        return ({
            mobileContacts: req.mobileContacts,
        });
    }

    ConsumerContactsFilterRes(res: *): { body: ConsumerContactsFilterResType } & APIResponseType {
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
        return ({
            withError: false,
            body: {
                activeMobileContacts: body.activeMobileContacts,
            },
        });
    }

}

export default GeneralMapping;
