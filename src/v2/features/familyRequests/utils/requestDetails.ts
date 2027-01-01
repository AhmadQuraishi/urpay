import moment from 'moment';
import {Util} from 'urpay/utils';
import {FamilyRequestItem} from '../api/types';

type DetailRow = {
  label: {key: string} | 'line';
  value?: string;
};

export const requestDetails = (item: FamilyRequestItem): DetailRow[] => {
  const details: DetailRow[] = [
    {
      label: {key: 'family.requestType'},
      value: `family.requestTypes.${item.type}`,
    },
    {label: 'line'},
    {
      label: {key: 'family.requestDate'},
      value: moment(item.createDateTime).format('DD/MM/YYYY  hh:mm A'),
    },
    {label: 'line'},
    {
      label: {key: 'family.updateDate'},
      value: moment(item.lastUpdateDateTime).format('DD/MM/YYYY  hh:mm A'),
    },
    {label: 'line'},
    {
      label:
        item.status === 'PENDING'
          ? {key: 'family.senderMobile'}
          : {key: 'family.receiverMobile'},
      value: item.mobileNumber,
    },
  ];

  if (item.status === Util.Constants.FAMILY_REQUEST_STATUS.REJECTED) {
    details.push({
      label: {key: 'family.rejectionReason'},
      value: item.lastUpdateReason,
    });
  }

  return details;
};
