// @flow

import type {APIResponseType} from "../util/types";

export interface WalletManageInterface {
    getWalletDts(req: WalletManageReqType): Promise<{ body: WalletManageResType } & APIResponseType>,

    getTerminalDisplay(req: GetTerminalDisplayReqType): Promise<{ body: GetTerminalDisplayResType } & APIResponseType>,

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
