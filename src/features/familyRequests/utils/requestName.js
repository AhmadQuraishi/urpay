//@flow

import getTestId from 'urpay/utils/getTestId';
import AppContext from 'urpay/utils/AppContext';
import i18n from '../../../i18next/i18n';
import type {GetFamilyRequestDetailsResType} from '../api/familyRequests.types';
import {isChangeMobileType, isDelinkType} from './isDelinkOrMobileChange';
import languageUtil from 'urpay/utils/languageUtil';

export const requestName = (
  type: GetFamilyRequestDetailsResType['type']
): string => {
  switch (type) {
    case 'MOBILE_CHANGE':
      return AppContext.translate('FWRevamp.LinkRequest.Label2');
    case 'LINK_TO_FAMILY':
      return AppContext.translate('FWRevamp.LinkRequest.Label1');

    default:
      return AppContext.translate('FWRevamp.LinkRequest.Label3');
  }
};

export const requestTypeName = (
  type?: GetFamilyRequestDetailsResType['type']
): string => {
  if (isChangeMobileType(type)) {
    return AppContext.translate('FWRevamp.LinkRequest.Label2');
  } else if (isDelinkType(type)) {
    return AppContext.translate('FWRevamp.LinkRequest.Label3');
  } else {
    return AppContext.translate('FWRevamp.LinkRequest.Label1');
  }
};

export const username = (
  item?: GetFamilyRequestDetailsResType | null
): string => {
  const state = {
    en: item?.requesterFirstNameEn,
    ar: item?.requesterFirstNameAr,
    hi: item?.requesterFirstNameEn,
    ur: item?.requesterFirstNameEn,
  };
  return languageUtil.translate(state);
};
