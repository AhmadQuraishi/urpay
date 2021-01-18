// @flow

import type {APIResponseType} from '../util/types';


//======================== Class Interface ==============================

export interface GeneralInterface {
    consumerContactsFilter(req: ConsumerContactsFilterReqType): Promise<{ body: ConsumerContactsFilterResType } & APIResponseType>,
};


//========================================================================


export type ConsumerContactsFilterReqType = {
    mobileContacts: string[]
}
export type ConsumerContactsFilterResType = {
    activeMobileContacts: string[]
}
