// @flow
import type {APIResponseType} from '../util/types';
export interface ARBInterface {
  getARBCustomer(
    req: GetARBCustomerReqType
  ): Promise<{body: GetARBCustomerResType} & APIResponseType>;
}

export type GetARBCustomerReqType = {
  mobileNumber: string,
};

export type GetARBCustomerResType = {
  IDNumber: string,
  IDType: string,
};
