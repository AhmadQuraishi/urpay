import {FamilyRequestType} from '../api/types';
import {isChangeMobileType, isDelinkType} from './isDelinkOrMobileChange';

type ApproveContent = {
  title: {key: string};
  message: {key: string; interpolationMap?: Record<string, string | undefined>};
  icon: string;
};

export const approveRequestContent = (
  type?: FamilyRequestType,
  mobileNumber?: string,
  name?: string,
): ApproveContent => {
  if (isChangeMobileType(type)) {
    return {
      title: {key: 'FWRevamp.Confirm.Title'},
      icon: 'Mobile2',
      message: {
        key: 'FWRevamp.Confirm.Description',
        interpolationMap: {mobileNum: mobileNumber},
      },
    };
  } else if (isDelinkType(type)) {
    return {
      title: {key: 'FWRevamp.Delink.Title'},
      icon: 'Insufficient',
      message: {
        key: 'FWRevamp.Delink.Description',
        interpolationMap: {Name: name},
      },
    };
  }
  return {title: {key: ''}, icon: '', message: {key: ''}};
};
