// @flow
import type {APIResponseType} from 'src/util/types';

export interface InternationalWalletInterface {
  getInternationalWallets(
    req: GetInternationalWalletsReqType
  ): Promise<{body: GetInternationalWalletsResType} & APIResponseType>;
}

export type GetInternationalWalletsReqType = {};

export type GetInternationalWalletsResType = {
  count: Number;
  walletsConfiguration: Array<{
    countryIso3Code: string;
    currencyIso3Code: string;
    deliveryOptionCode: string;
    id: number;
    imageURL?: string;
    mtoCode: string;
    requiredAttributes?: string;
    status: string;
    walletName: string;
    createAndUpdateDetails?: {
      createDate: string;
      createUser: string;
      updateDate: string;
      updateUser: string;
    };
  }>;
};
