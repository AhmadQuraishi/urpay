// @flow

import type {AuthenticationInterface} from './authentication.types';
import type {PaymentsInterface} from './payments.types';
import type {ConsumerMngInterface} from './consumerMng.types';
import type {TransfersInterface} from './transfers.types';
import type {WalletManageInterface} from './walletMng.types';
import type {APIHeaderType} from '../util/types';
import type {NotificationInterface} from './notifications.types';
import type {APIConstantsInterface} from './_constants.types';
import type {MoneyRequestInterface} from './moneyRequest.types';
import type {GeneralInterface} from './general.types';
import type {BeneficiariesInterface} from './beneficiaries.types';
import type {HelpCenterInterface} from './helpCenter.types';
import type {CardsInterface} from './cards.types';
import type {MoneyGramsInterface} from './moneygram.types';

export interface IndexInterface {
    getErrorMessage(error?: string, e?: any): string,

    callAPI(type: 'post' | 'put' | 'get', apiURL: { url: string, type: string }, body: any, header: APIHeaderType, params: any, config: any): any

    setHeaderData(data: APIHeaderType): void;

    clearHeaderData(): void;

    CONSTANTS: APIConstantsInterface,

    API_Calls: {
        Authentication: AuthenticationInterface,
        ConsumerMng: ConsumerMngInterface,
        Payments: PaymentsInterface,
        Transfers: TransfersInterface,
        WalletManage: WalletManageInterface,
        Notifications: NotificationInterface
        MoneyRequest: MoneyRequestInterface,
        HelpCenter: HelpCenterInterface,
        General: GeneralInterface,
        Cards: CardsInterface,
        Beneficiaries: BeneficiariesInterface,
        MoneyGram: MoneyGramsInterface
    }
}
