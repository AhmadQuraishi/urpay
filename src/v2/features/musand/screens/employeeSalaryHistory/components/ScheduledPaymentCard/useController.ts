import { useState, useCallback } from 'react';
import { useTheme } from 'src/Theme/useTheme';
import API from 'src/api';
import { Util } from 'urpay/utils/index';
import { MUSANED_PAYMENT_STATUS } from '../../../../constants';

const getPillColors = (status: string, colors: any) => {
  switch (status) {
    case MUSANED_PAYMENT_STATUS.ACTIVE:
      return {
        fill: colors.background_light,
        track: colors.primary_100,
        textColor: colors.content_accent,
      };
    case MUSANED_PAYMENT_STATUS.COMPLETED:
      return {
        fill: colors.content_positive,
        track: colors.background_light_positive,
        textColor: colors.background_light,
      };
    case MUSANED_PAYMENT_STATUS.CANCELLED:
      return {
        fill: colors.content_disabled,
        track: colors.background_default,
        textColor: colors.background_light,
      };
    default:
      return {
        fill: colors.background_light,
        track: colors.primary_100,
        textColor: colors.content_accent,
      };
  }
};

const useController = (item: any, getFormattedScheduledStatus: any) => {
  const [expanded, setExpanded] = useState(false);
  const [loadingDue, setLoadingDue] = useState(false);
  const [duePayments, setDuePayments] = useState<any[]>([]);
  const { AppStylesV2 } = useTheme();

  let payDetails: any = {};
  try { payDetails = JSON.parse(item?.paymentDetails || '{}'); } catch (_) {}

  const status = getFormattedScheduledStatus(item?.status);
  const pillColors = getPillColors(item?.status, AppStylesV2);
  const canExpand = (item?.successDuePaymentsCount ?? 0) > 0;

  const onToggle = useCallback(async () => {
    if (!expanded && !duePayments.length) {
      setLoadingDue(true);
      try {
        const response = await API.API_Calls.Musand.getDuePaymentList({
          limit: 150,
          offset: 0,
          status: 'SUCCESS',
          scheduledPaymentId: item.id,
        });
        setDuePayments(response?.duePayments ?? []);
      } catch (_) {
        // keep list empty on failure
      } finally {
        setLoadingDue(false);
      }
    }
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setExpanded(prev => !prev);
  }, [expanded, duePayments.length, item.id]);

  return {
    expanded,
    loadingDue,
    duePayments,
    payDetails,
    status,
    pillColors,
    canExpand,
    onToggle,
    AppStylesV2,
  };
};

export default useController;
