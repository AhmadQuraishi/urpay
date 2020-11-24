// @flow

import type {AuthenticationInterface} from "./authentication.types";
import type {PaymentsInterface} from "./payments.types";
import type {ConsumerMngInterface} from "./consumerMng.types";
import type {TransfersInterface} from "./transfers.types";
import type {WalletManageInterface} from "./walletMng.types";

export interface IndexInterface {
    getErrorMessage(error?: string, e?: any): string,

    API_Calls: {
        Authentication: AuthenticationInterface,
        ConsumerMng: ConsumerMngInterface,
        Payments: PaymentsInterface,
        Transfers: TransfersInterface,
        WalletManage: WalletManageInterface
    }
}
