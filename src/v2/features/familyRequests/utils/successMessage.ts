import {FamilyRequestType} from '../api/types';
import {isChangeMobileType, isDelinkType} from './isDelinkOrMobileChange';

export const successMessage = (type?: FamilyRequestType): string => {
  if (isChangeMobileType(type)) {
    return 'FWRevamp.Approved.SuccessMsg';
  } else if (isDelinkType(type)) {
    return 'FWRevamp.DeRequest.SuccessMsg';
  }
  return 'FamilyW.NewRequest.SuccessMsg2';
};
