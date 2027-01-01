import {FamilyRequestItem} from '../api/types';

export type RequestAction = {
  label: {key: string};
  action: () => void;
  icon: string;
};

export const actionsList = (
  item: FamilyRequestItem,
  isReceiver: boolean,
  openApproveSlide: () => void,
  openRejectSlider: () => void,
  openCancelSlider: () => void,
): RequestAction[] => {
  if (isReceiver && (item.status === 'PENDING' || item.status === 'APPROVED')) {
    return [
      {
        label: {key: 'requests.approve'},
        action: openApproveSlide,
        icon: 'Accept',
      },
      {
        label: {key: 'requests.reject'},
        action: openRejectSlider,
        icon: 'Cancel',
      },
    ];
  }
  if (item.status === 'PENDING') {
    return [
      {
        label: {key: 'family.cancel'},
        action: openCancelSlider,
        icon: 'Cancel',
      },
    ];
  }
  return [];
};
