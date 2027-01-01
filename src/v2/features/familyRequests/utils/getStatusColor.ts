import {AppStylesV2Type} from 'src/AppV2.style';
import {FamilyRequestStatus} from '../api/types';

export const getStatusColor = (
  status: FamilyRequestStatus,
  appStylesV2: AppStylesV2Type,
): string => {
  switch (status) {
    case 'PENDING':
      return appStylesV2.content_paragraph;
    case 'APPROVED':
      return appStylesV2.content_positive;
    default:
      return appStylesV2.content_negative;
  }
};
