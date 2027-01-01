//@flow

import getTestId from 'urpay/utils/getTestId';
import type {GetFamilyRequestDetailsResType} from '../../../api/family.types';

import {isChangeMobileType, isDelinkType} from './isDelinkOrMobileChange';

export const successMessage = (
  type?: GetFamilyRequestDetailsResType['type']
): string => {
  if (isChangeMobileType(type)) {
    return 'FWRevamp.Approved.SuccessMsg';
  } else if (isDelinkType(type)) {
    return 'FWRevamp.DeRequest.SuccessMsg';
  }

  return 'FamilyW.NewRequest.SuccessMsg2';
};
