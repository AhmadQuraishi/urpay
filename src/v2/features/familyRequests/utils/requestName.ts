import languageUtil from 'urpay/utils/languageUtil';
import {FamilyRequestDetail, FamilyRequestType} from '../api/types';
import {isChangeMobileType, isDelinkType} from './isDelinkOrMobileChange';

export const requestName = (type?: FamilyRequestType): {key: string} => {
  switch (type) {
    case 'MOBILE_CHANGE':
      return {key: 'FWRevamp.LinkRequest.Label2'};
    case 'LINK_TO_FAMILY':
      return {key: 'FWRevamp.LinkRequest.Label1'};
    default:
      return {key: 'FWRevamp.LinkRequest.Label3'};
  }
};

export const requestTypeName = (type?: FamilyRequestType): {key: string} => {
  if (isChangeMobileType(type)) {
    return {key: 'FWRevamp.LinkRequest.Label2'};
  } else if (isDelinkType(type)) {
    return {key: 'FWRevamp.LinkRequest.Label3'};
  }
  return {key: 'FWRevamp.LinkRequest.Label1'};
};

export const username = (
  item?:
    | Pick<FamilyRequestDetail, 'requesterFirstNameAr' | 'requesterFirstNameEn'>
    | null,
): string => {
  const state = {
    en: item?.requesterFirstNameEn,
    ar: item?.requesterFirstNameAr,
    hi: item?.requesterFirstNameEn,
    ur: item?.requesterFirstNameEn,
  };
  return languageUtil.translate(state);
};
