//@flow

import getTestId from 'urpay/utils/getTestId';
import moment from 'moment';

export const formatRequestDateTime = (dateTime?: string): string =>
  moment(dateTime).format('DD/MM/YYYY  hh:mm A');

export const formatRequestDate = (dateTime?: string): string =>
  moment(dateTime).format('DD.MM.YYYY');
