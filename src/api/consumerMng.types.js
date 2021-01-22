// @flow
import type {APIResponseType, WalletTypes} from '../util/types';

export interface ConsumerMngInterface {
    getConsumerDetails(req: GetConsumerDetailsReqType): Promise<{ body: GetConsumerDetailsResType } & APIResponseType>,

    getConsumerProfileDisplayDetails(req: GetConsumerProfileDisplayDetailsReqType): Promise<{ body: GetConsumerProfileDisplayDetailsResType } & APIResponseType>,

    updateProfileSettings(req: UpdateProfileDetailsReqType): Promise<{ body: UpdateProfileDetailsResType } & APIResponseType>,

    getWalletConsumedLimit(req: GetWalletConsumedLimitReqType): Promise<{ body: GetWalletConsumedLimitResType } & APIResponseType>,
}

export type GetConsumerDetailsReqType = {
    consumerId: string
}

export type GetConsumerDetailsResType = {
    consumerId: string | number,
    allowPromotions: boolean,
    allowQRCodePaymentBeforeLogin: boolean,
    showProfilePic: boolean,
    email: string,
    incomeRange: string,
    isIdExpired: boolean,
    isIdValidated: boolean,
    jobCategory: string,
    kycDate: string,
    mobile: string,
    poiNumber: string,
    name: { ar: string, en: string },
    firstName: { ar: string, en: string },
    showName: boolean,
    status: string,
    profilePic: string,
    wallets: { id: number, tierId: number, type: WalletTypes, walletNum: string }[],
}

export type GetConsumerProfileDisplayDetailsReqType = {
    mobile?: string,
    walletNum?: string
}

export type GetConsumerProfileDisplayDetailsResType = {
    name: { en: string, ar: string },
    img: string,
}


export type UpdateProfileDetailsReqType = {
    consumerId: string,
    allowPushNotifications: boolean,
    allowQRPaymentBeforeLogin: boolean,
    profilePicture: string,
    preferredLanguage: string,
    showName: boolean,
    showProfilePicture?: boolean
}
export type UpdateProfileDetailsResType = {}

export type GetWalletConsumedLimitReqType = {
    walletId: string,
    transactionId: string
}

export type GetWalletConsumedLimitResType = {
    incomingMonthlyConsumption: number,
    outgoingMonthlyConsumption: number,
    transactionGroupId: string
}[]
