// @flow
import type {APIResponseType, WalletTypes} from '../util/types';
import {GetConsumerDetailsResType} from './consumerMng.types';

export interface GeneralInterface {
    getPromotionsList(req: GetPromotionsListReqType): Promise<{ body: GetPromotionsListResType } & APIResponseType>
}

export type GetPromotionsListReqType = {}

export type GetPromotionsListResType = {
    text_1: string,
    text_2: string,
    img: string
}[]
