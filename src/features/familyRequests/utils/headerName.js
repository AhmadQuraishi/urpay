//@flow

import getTestId from 'urpay/utils/getTestId';
import i18n from '../../../i18next/i18n';
import type {GetFamilyRequestDetailsResType} from '../../../api/family.types';
import {isChangeMobileType, isDelinkType} from './isDelinkOrMobileChange';
import AppContext from 'urpay/utils/AppContext';

export const headerName = (
  type?: GetFamilyRequestDetailsResType['type']
): string => {
  if (isChangeMobileType(type)) {
    return AppContext.translate('FWRevamp.Contacts.Header');
  } else if (isDelinkType(type)) {
    return AppContext.translate('FWRevamp.DelinkRequest.Header');
  } else {
    return AppContext.translate('FWRevamp.Linking.Header');
  }
};
