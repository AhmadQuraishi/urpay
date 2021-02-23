// @flow

import type {APIResponseType} from '../util/types';

export interface WalletManageInterface {
    getWalletDts(req: WalletManageReqType): Promise<{ body: WalletManageResType } & APIResponseType>,

    getTerminalDisplay(req: GetTerminalDisplayReqType): Promise<{ body: GetTerminalDisplayResType } & APIResponseType>,

    getTierDetails(req: GetTierDetailsReqType): Promise<{ body: GetTierDetailsResType } & APIResponseType>

}


export type WalletManageReqType = {
    walletId: string,
}

export type WalletManageResType = {
    availableBalance: number,
    closingBalance: number,
    currency: string,
    currentBalance: number,
    id: string,
    isDefault: boolean,
    openingBalance: number,
    ownerPartyId: string,
    status: string,
    tierId: string,
    type: string,
    valueDate: string,
    virtualIBAN: string,
    walletNumber: string
}


export type GetTerminalDisplayReqType = {
    terminalId: string,
}

export type GetTerminalDisplayResType = {
    merchantName: { en: string, ar: string },
    logo: string,
    terminalName: { en: string, ar: string }
}

export type GetTierDetailsReqType = {
    tierId: string
}
export type GetTierDetailsResType = {
    id: string,
    code: string,
    description: { en: string, ar: string },
    incomingMonthlyLimit: number,
    outgoingMonthlyLimit: number,
    allowedTransactionGroups: {
        incomingMonthlyLimit: number,
        outgoingMonthlyLimit: number,
        transactionGroupCode: string,
        transactionGroupId: string

    }[],
    allowedTransactionRequestTypes: {
        maxTransactionAmountLimit: number,
        minTransactionAmountLimit: number,
        transactionRequestTypeCode: string,
        transactionRequestTypeId: number
    }[]
}

