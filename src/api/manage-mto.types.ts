// @flow
import type {APIResponseType} from '../util/types';

export interface ManageMTOInterface {
  getCountryList(
    mtoType?: string,
    offset?: number
  ): Promise<{body: any} & APIResponseType>;

  getAvailableMTOs(countryCode: string): Promise<{body: any} & APIResponseType>;

  getCurrencies(
    req: CurrenciesOptionsRequest
  ): Promise<{body: any} & APIResponseType>;

  getDeliveryOptions(
    req: DeliveryOptionsRequest
  ): Promise<{body: any} & APIResponseType>;
}

export type DeliveryOptionsRequest = {
  countryCode: string;
  mtoType: string;
  limit?: string;
  offset?: string;
};

export type CurrenciesOptionsRequest = {
  countryIso3Code: string;
  mtoType: string;
  limit?: string;
  offset?: string;
  deliveryOptionCode?: string;
};
