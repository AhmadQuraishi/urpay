import {FamilyRequestType} from '../api/types';

export const isDelinkType = (type?: FamilyRequestType): boolean =>
  ['DELINK_FROM_FAMILY', 'DELINK_FROM_EXTERNAL_FAMILY'].includes(
    type as string,
  );

export const isChangeMobileType = (type?: FamilyRequestType): boolean =>
  ['MOBILE_CHANGE', 'EXTERNAL_CHANGE_MOBILE'].includes(type as string);

export const isWalletLinkingType = (type?: FamilyRequestType): boolean =>
  type === 'LINK_TO_FAMILY';

export const isDelinkOrMobileChange = (type?: FamilyRequestType): boolean =>
  isDelinkType(type) || isChangeMobileType(type);
