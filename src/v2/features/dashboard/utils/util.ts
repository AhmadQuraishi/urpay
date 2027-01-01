import {Util} from 'urpay/utils/index';
import {
  DASHBOARD_ITEMS,
  DASHBOARD_MODAL_HANDLER,
  DASHBOARD_MODAL_NAME,
  LOADING_DURATION,
} from '../constants';
import AppContext, {DASHBOARD_ITEMS_KEY} from 'urpay/utils/AppContext';
import _ from 'lodash';
import {useMemo} from 'react';
import {DeviceEventEmitter} from 'react-native';
import {useSelector} from 'react-redux';
import {
  getUserConsumerStatus,
  getUserDetails,
  getUserTierDetails,
} from 'urpay/redux/redux.selectors';
import {SERVICES_TYPE} from 'src/v2/hooks/services/servicesListConfig';
import useServicesList from 'src/v2/hooks/services/useServiceList';
import {IMoneyRequest} from '../items/sections/moneyRequests/types';
import {ThemeDataType} from 'src/Theme/util/types';

export const entitledDashboardItems = () => {
  try {
    let savedItems = AppContext.get(DASHBOARD_ITEMS_KEY, true);

    let items = [...DASHBOARD_ITEMS].map((item) => ({...item}));

    items = items.filter((item) => {
      const isEntitled = 
      Util.Functions.IsItemEntitled(
        item.entitlementKey
      )?.entitled;

      if (isEntitled && savedItems && savedItems[item.id] !== undefined) {
        item.priority = savedItems[item.id];
      }
      return isEntitled;
    });

    items.sort((a, b) => a.priority - b.priority);
    return items;
  } catch (error) {
    console.error('Failed in entitledDashboardItems', error);
  }

  return DASHBOARD_ITEMS;
};

export const useSortableServices = () => {
  const {servicesListV2} = useServicesList({});
  const sortableServicesList = useMemo(() => {
    return servicesListV2.filter(
      (service) =>
        service && service.order >= 0 && service.type === SERVICES_TYPE.POPULAR
    );
  }, [servicesListV2]);
  return sortableServicesList;
};

export const showModal = (modalName: DASHBOARD_MODAL_NAME) => {
  DeviceEventEmitter.emit(DASHBOARD_MODAL_HANDLER, modalName);
};

export const isKidBlocked = (): boolean => {
  try {
    const consumerStatus = useSelector(getUserConsumerStatus);
    return (
      AppContext.isKidMode() &&
      consumerStatus === Util.Constants.USER_STATUS.BLOCKED
    );
  } catch (e) {
    return false;
  }
};

export const isBlocked = (): boolean => {
  try {
    const userDetails = useSelector(getUserDetails);
    const hasAbnormalDeviceLogin = _.some(userDetails?.blocks, {
      blockReason: 'ABNORMAL_DEVICE_LOGIN',
    });
    return hasAbnormalDeviceLogin;
  } catch (e) {
    return true;
  }
};

export const loadingTimeOut = async () => {
  await new Promise((resolve) => setTimeout(resolve, LOADING_DURATION));
};

export const sliceArray = <T>(array: T[], chunkSize: number): T[][] => {
  const results: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    results.push(array.slice(i, i + chunkSize));
  }
  return results;
};

export const getStatusDetails = (statusCode: IMoneyRequest['status']) => {
  switch (statusCode) {
    case 'REQUESTED':
      return {
        label: 'Pending.Status',

        color: 'new_color_38',
      };
    case 'ACCEPTED':
      return {
        label: 'Accepted.Status',
        color: 'new_color_34',
      };
    case 'REJECTED':
      return {
        label: 'Rejected.Status',
        color: 'new_color_39',
      };
    case 'CANCELLED':
      return {
        label: 'Cancelled.Status',
        color: 'new_color_39',
      };
    default:
      return {
        label: 'Failed.Status',
        color: 'new_color_40',
      };
  }
};

const TIERS = {   // if we have specific assets for the upcoming tiers, we can add them here
  // FULL: 'full',
  // HAJJ: 'hajj', 
  PREMIUM: 'premium',
  FAMILY: 'kid',
} as const;

type TierValue = typeof TIERS[keyof typeof TIERS];

export function useUserTier(): TierValue | undefined {
  try {
    const userTierDetails = useSelector(getUserTierDetails);

    const code = userTierDetails?.code;

    if (!code) return undefined;


    // Loop through TIERS and match
    for (const key in TIERS) {
      const value = TIERS[key as keyof typeof TIERS];
      if (code.includes(key)) {
        return value;
      }
    }

    return undefined;
  } catch (e) {
    console.log('Error fetching theme data:', e);
    return undefined;
  }
}

