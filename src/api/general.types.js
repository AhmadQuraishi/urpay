// @flow
import type {APIResponseType, WalletTypes} from '../util/types';
import {GetConsumerDetailsResType} from './consumerMng.types';

export interface GeneralInterface {
    getPromotionsList(req: GetPromotionsListReqType): Promise<{ body: GetPromotionsListResType } & APIResponseType>

    updateProfileImg(req: UpdateProfileImgReqType): Promise<{ body: UpdateProfileImgResType } & APIResponseType>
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

