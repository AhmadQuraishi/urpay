// @flow
import type {APIResponseType, WalletTypes} from '../util/types';
import {GetConsumerDetailsResType} from './consumerMng.types';

export interface GeneralInterface {

    consumerContactsFilter(req: ConsumerContactsFilterReqType): Promise<{ body: ConsumerContactsFilterResType } & APIResponseType>

    getPromotionsList(req: GetPromotionsListReqType): Promise<{ body: GetPromotionsListResType } & APIResponseType>

    updateProfileImg(req: UpdateProfileImgReqType): Promise<{ body: UpdateProfileImgResType } & APIResponseType>

    getBanksList(req: GetBanksListReqType): Promise<{ body: GetBanksListResType } & APIResponseType>

    addToApplePay(req: AddToApplePayReqType): Promise<{ body: AddToApplePayResType } & APIResponseType>
    consumerFrequentContactsDetailsInquir(req:ConsumerFrequentContactsDetailsInquirReqType):Promise<{body: ConsumerFrequentContactsDetailsInquirResType} & APIResponseType>
}

export type GetPromotionsListReqType = {}

export type GetPromotionsListResType = {
    text_1: string,
    text_2: string,
    text_1_color: string,
    text_2_color: string,
    img: string
}[]

export type UpdateProfileImgReqType = {
    formData: any
}

export type UpdateProfileImgResType = {}

export type LOVReqType = {
    att1?: string,
    att2?: string,
    att3?: string,
    att4?: string,
    itemCode?: string,
    type: string
}
export type LOVResType = {
    att1?: string,
    att2?: string,
    att3?: string,
    att4?: string,
    code: string,
    nameEn: string,
    nameAr: string,
}[]


export type GetBanksListReqType = {}
export type GetBanksListResType = {
    code: string,
    id: string,
    nameAr: string,
    nameEn: string
}[];


export type ConsumerContactsFilterReqType = {
    mobileContacts: string[]
}
export type ConsumerContactsFilterResType = {
    activeMobileContacts: string[]
}

export type AddToApplePayReqType = {
    nonce: string,
    nonceSignature: string,
    apexCertificates: string[],
    networkName: string,
    vpan: string,
    productType?: string,
}

export type AddToApplePayResType = {
    encryptedPassData: string,
    wrappedKey: string,
    ephemeralPublicKey: string,
    activationCode: string,
}

export type ConsumerFrequentContactsDetailsInquirReqType ={
    walletId :string
}

export type ConsumerFrequentContactsDetailsInquirResType ={
    contacts:
        {
            count: number,
            otherPartyId: string,
            otherWalletId: number,
            otherWalletNameAr: string,
            otherWalletNameEn: string,
            profilePicture: string,
            mobile:string
        }[]

}

