import {useMemo} from 'react';
import {Util} from 'src/util';
import {getDateDifferenceInDays, parseDateWithFormat} from 'src/util/dateUtil';
import type {ConsentData} from '../consentDetailsBody/types';

export const useController = (data: ConsentData) => {
  const expiryDate = data?.endDate || data?.expiryDate;
  const creationDate = data?.startingDate;

  const daysUntilExpiry = useMemo(() => {
    if (!expiryDate) {
      return 0;
    }
    // Fall back to today when the consent has no starting date yet.
    const start = creationDate
      ? parseDateWithFormat(creationDate, Util.Constants.DATE_FORMAT).toDate()
      : new Date();
    const end = parseDateWithFormat(
      expiryDate,
      Util.Constants.DATE_FORMAT
    ).toDate();
    return Math.max(0, getDateDifferenceInDays(start, end));
  }, [expiryDate, creationDate]);

  return {
    expiryDate,
    creationDate: creationDate || '',
    expiryDateLabel: expiryDate || '',
    daysUntilExpiry,
    status: data?.status,
    lastUpdate: data?.lastUpdate,
    statusUpdateDate: data?.statusUpdateDate,
  };
};
