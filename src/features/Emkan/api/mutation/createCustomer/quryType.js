//@flow

import type {EmkanDeclaration} from '../../query/getDeclaration/quryType';

export type CreateCustomerReqType = {
  email: string,
  purpose: string,
};

export type CreateCustomerResType = {
  emkanDeclaration: EmkanDeclaration,
};
