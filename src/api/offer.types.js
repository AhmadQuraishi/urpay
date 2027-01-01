// @flow

import type {APIResponseType} from '../util/types';

export interface OfferInterface {
  getOffersList(
    req: GetOffersListReqType
  ): Promise<{body: GetOffersListResType} & APIResponseType>;
  getAllOffersList(
    req: GetAllOffersListReqType
  ): Promise<{body: GetAllOffersListResType} & APIResponseType>;
  getOffersDetails(
    req: GetOfferDetailReqType
  ): Promise<{body: GetOfferDetailResType} & APIResponseType>;
  getOffersGroups(
    req: GetOffersGroupReqType
  ): Promise<{body: GetOffersGroupResType} & APIResponseType>;
  getOffersBySearch(
    req: GetOffersBySearchReqType
  ): Promise<{body: GetOffersBySearchResType} & APIResponseType>;
}

export type GetOffersListReqType = {
  sortOption: string,
  offertype: string,
  offergroup: string,
  offercategory: string,
  city: string,
  personaId: string,
  location: {
    latitude: string,
    longitude: string,
  },
  pageoffset: number,
};
export type GetOffersListResType = {
  offerTitle: string,
  backgroundUrl: string,
  description: string,
  offerTag: string,
  logoUrl: string,
  website: string,
  id: string,
  offercategory: string,
  offertype: string,
  bodyText: string,
  to: string,
  promoCode: string,
  howToRedeem: string,
  termsAndCondition: string,
};

export type GetAllOffersListReqType = {
  city: string,
  offercategory: string,
  personaId: string,
};
export type GetAllOffersListResType = {
  offerTitle: string,
  backgroundUrl: string,
  description: string,
  logoUrl: string,
  offerTag: string,
  website: string,
  offercategory: string,
  id: string,
};

export type GetOfferDetailReqType = {
  id: string,
};
export type GetOfferDetailResType = {
  offerTitle: string,
  backgroundUrl: string,
  description: string,
  logoUrl: string,
  offerTag: string,
  offerType: string,
  bodyText: string,
  to: string,
  promoCode: string,
  howtoredeem: string,
  termsandcondition: string,
};

export type GetOffersGroupReqType = {
  // nothing so far
};
export type GetOffersGroupResType = {
  offerNameEN: string,
  offerNameAR: string,
  icon: string,
  value: string,
  id: string,
};

export type GetOffersBySearchReqType = {
  offername: string,
  offertype: string,
};

export type GetOffersBySearchResType = {
  name_en: string,
  name_ar: string,
  offerTag: string,
  logoUrl: string,
  id: string,
};
