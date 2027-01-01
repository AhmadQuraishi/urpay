//@flow

import getTestId from 'urpay/utils/getTestId';
import AppContext from 'urpay/utils/AppContext';
import type {GetFamilyRequestDetailsResType} from '../../../api/family.types';

import {isChangeMobileType, isDelinkType} from './isDelinkOrMobileChange';

type ReturnType = {
  title: string,
  message: string,
  icon: string,
};

type Props = {
  type?: GetFamilyRequestDetailsResType['type'],
  mobileNumber?: GetFamilyRequestDetailsResType['mobileNumber'],
  name: string,
};

export const approveRequestContent = (
  type?: GetFamilyRequestDetailsResType['type'],
  mobileNumber?: GetFamilyRequestDetailsResType['mobileNumber'],
  name: string
): ReturnType => {
  if (isChangeMobileType(type)) {
    return {
      title: AppContext.translate('FWRevamp.Confirm.Title'),
      icon: 'Mobile2',
      message: AppContext.translate('FWRevamp.Confirm.Description', {
        mobileNum: mobileNumber,
      }),
    };
  } else if (isDelinkType(type)) {
    return {
      title: AppContext.translate('FWRevamp.Delink.Title'),
      icon: 'Insufficient',
      message: AppContext.translate('FWRevamp.Delink.Description', {
        Name: name,
      }),
    };
  }
  return {title: '', icon: '', message: ''};
};
