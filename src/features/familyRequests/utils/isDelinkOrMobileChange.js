//@flow

import getTestId from 'urpay/utils/getTestId';
import type {GetFamilyRequestDetailsResType} from '../../../api/family.types';

export const isDelinkType = (
  type?: GetFamilyRequestDetailsResType['type']
): boolean => {
  return ['DELINK_FROM_FAMILY', 'DELINK_FROM_EXTERNAL_FAMILY'].includes(type);
};

export const isChangeMobileType = (
  type?: GetFamilyRequestDetailsResType['type']
): boolean => {
  return ['MOBILE_CHANGE', 'EXTERNAL_CHANGE_MOBILE'].includes(type);
};

export const isWalletLinkingType = (
  type?: GetFamilyRequestDetailsResType['type']
): boolean => {
  return type === 'LINK_TO_FAMILY';
};

export const isDelinkOrMobileChange = (
  type?: GetFamilyRequestDetailsResType['type']
): boolean => {
  return isDelinkType(type) || isChangeMobileType(type);
};
