// @flow

import getTestId from 'urpay/utils/getTestId';
import moment from 'moment-hijri';

export const dateFormatting = (value: string, isHijri: boolean): string => {
  const state = moment(value, 'DD.MM.YYYY').locale('en');
  if (isHijri) {
    return state.format('iDD.iMM.iYYYY');
  } else {
    const date = moment(state).format('DD.MM.YYYY');
    return date.toString();
  }
};
