// @flow

import type {AuthenticationInterface} from "./authentication.types";
import type {PaymentsInterface} from "./payments.types";
import type {ConsumerMngInterface} from "./consumerMng.types";

export interface IndexInterface {
    getErrorMessage(error?: string, e?: any): string,

    API_Calls: {
        Authentication: AuthenticationInterface
        ConsumerMng:ConsumerMngInterface,
        Payments: PaymentsInterface
    }
}
