// @flow

import type {AuthenticationInterface} from "./authentication.types";
import type {PaymentsInterface} from "./payments.types";

export interface IndexInterface {
    getErrorMessage(error?: string, e?: any): string,

    API_Calls: {
        Authentication: AuthenticationInterface
        Payments: PaymentsInterface
    }
}
