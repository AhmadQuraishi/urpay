import {
  OPEN_BANKING_DASHBOARD_STATUS,
  OPEN_BANKING_HISTORY_DATE_LABEL,
} from '../../utils/constants';
import { getMinutesSince } from '../../utils/helper';

// History labels used when the status changed less than an hour ago.
const OPEN_BANKING_HISTORY_RECENT_LABEL: Record<string, string> = {
  [OPEN_BANKING_DASHBOARD_STATUS.REVOKED]: 'RevokedDate.Status',
  [OPEN_BANKING_DASHBOARD_STATUS.EXPIRED]: 'ExpiredDeate.Status',
};

export const useController = ({
  expiryDate,
  isHistory,
  status,
  lastUpdate,
  statusUpdateDate,
}: {
  expiryDate?: string;
  isHistory: boolean;
  status?: string;
  lastUpdate?: string;
  statusUpdateDate?: string;
}) => {
  const showExpiryDate =
    !isHistory || status === OPEN_BANKING_DASHBOARD_STATUS.EXPIRED;

  const diffMinutes = statusUpdateDate
    ? getMinutesSince(statusUpdateDate)
    : NaN;
  const recentLabelKey =
    isHistory && diffMinutes < 60
      ? OPEN_BANKING_HISTORY_RECENT_LABEL[status ?? '']
      : undefined;

  const dateLabelKey = isHistory
    ? recentLabelKey ??
      OPEN_BANKING_HISTORY_DATE_LABEL[status ?? ''] ??
      'ExpiredOn.Label'
    : 'neopWallet&Vas.OpenBMain.Label3';

  return {
    dateLabelKey,
    displayDate: showExpiryDate ? expiryDate : lastUpdate,
    diffMinutes: Number.isNaN(diffMinutes) ? undefined : diffMinutes,
    showStatusTag: !!status,
  };
};
