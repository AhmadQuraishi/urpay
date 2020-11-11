// @flow

import type {AuthenticationInterface} from "./authentication.types";

export interface IndexInterface {
    getErrorMessage(error?: string, e?: any): string,

    API_Calls: {
        Authentication: AuthenticationInterface
    }
}
