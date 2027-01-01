import { useState, useCallback, useEffect } from 'react';

import API from 'src/api';
import { useTheme } from 'src/Theme/useTheme';
import { dateFormatter } from 'src/util/dateUtil.ts';

const STATUS = {
  PLACED: 'Placed',
  SHIPPING: 'In Delivery',
  DELIVERED: 'Delivered',
  CANCELED: 'Canceled',
} as const;

export type Status = (typeof STATUS)[keyof typeof STATUS];

const useStepTheme = (status?: Status) => {
  const { AppStylesV2 } = useTheme();
  const THEMES = {
    [STATUS.PLACED]: {
      color: AppStylesV2.background_warning,
      status: AppStylesV2.content_warning,
      inactive: AppStylesV2.border_default,
      statusBg: AppStylesV2.background_light_warning,
      statusKey: 'DelivPlaced.Status',
    },
    [STATUS.SHIPPING]: {
      color: AppStylesV2.content_action,
      inactive: AppStylesV2.border_default,
      status: AppStylesV2.content_action,
      statusBg: AppStylesV2.background_light_accent,
      statusKey: 'DelivInDelivery.Status',
    },
    [STATUS.DELIVERED]: {
      color: AppStylesV2.border_positive,
      status: AppStylesV2.content_positive,
      inactive: AppStylesV2.border_default,
      statusBg: AppStylesV2.background_light_positive,
      statusKey: 'DelivDelivered.Status',
    },
  };
  return THEMES[status!];
};

const STEP_REACHED = {
  [STATUS.PLACED]: 0,
  [STATUS.SHIPPING]: 1,
  [STATUS.DELIVERED]: 2,
};
export const useDeliveryStatusController = ({ vPan }) => {
  const [status, setStatus] = useState<Status>();
  const [dateString, setDateString] = useState('');

  const theme = useStepTheme(status);

  const reachedIndex = STEP_REACHED[status!] ?? 0;

  const getCardDeliveryStatus = useCallback(async () => {
    try {
      if (!vPan) {
        return;
      }
      const response =
        await API.API_Calls.CardsV2.cardShipmentTrackingStatusInquiry({
          referenceId: vPan,
        });
      if (response.withError) {
        throw response;
      }
      setStatus(response?.body?.deliveryStatus);
      setDateString(dateFormatter(response?.body?.orderDate));
    } catch (e: any) {
      console.error({ getCardDeliveryStatusError: e, message: e.message });
    }
  }, [vPan]);

  useEffect(() => {
    getCardDeliveryStatus();
  }, [getCardDeliveryStatus]);

  return {
    status,
    dateString,
    reachedIndex,
    theme,
  };
};
