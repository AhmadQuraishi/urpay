import {Util} from 'urpay/utils/index';

import AppContext, {DASHBOARD_ITEMS_KEY} from 'urpay/utils/AppContext';
import useServicesList from 'src/hooks/useServiceList';
import _ from 'lodash';
import {useMemo} from 'react';
import {DeviceEventEmitter} from 'react-native';
import {useSelector} from 'react-redux';
import {getUserDetails} from 'urpay/redux/redux.selectors';
import {
  DASHBOARD_ITEMS,
  DASHBOARD_MODAL_HANDLER,
  DASHBOARD_MODAL_NAME,
} from '../constants';

export const entitledDashboardItems = () => {
  try {
    let savedItems = AppContext.get(DASHBOARD_ITEMS_KEY, true);

    let items = [...DASHBOARD_ITEMS].map((item) => ({...item}));

    items = items.filter((item) => {
      const isEntitled = Util.Functions.IsItemEntitled(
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
    return servicesListV2.filter((service) => service && service.order >= 0);
  }, [servicesListV2]);
  return sortableServicesList;
};

export const showModal = (modalName: DASHBOARD_MODAL_NAME) => {
  DeviceEventEmitter.emit(DASHBOARD_MODAL_HANDLER, modalName);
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
