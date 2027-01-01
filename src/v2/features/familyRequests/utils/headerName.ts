import {FamilyRequestType} from '../api/types';
import {isChangeMobileType, isDelinkType} from './isDelinkOrMobileChange';

export const headerName = (type?: FamilyRequestType): {key: string} => {
  if (isChangeMobileType(type)) {
    return {key: 'FWRevamp.Contacts.Header'};
  } else if (isDelinkType(type)) {
    return {key: 'FWRevamp.DelinkRequest.Header'};
  }
  return {key: 'FWRevamp.Linking.Header'};
};
