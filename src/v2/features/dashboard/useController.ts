import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect, useNavigation} from '@react-navigation/core';
import {isEqual} from 'lodash';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {Alert, DeviceEventEmitter} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import API from 'urpay/api';
import AppContext, {
  DASHBOARD_ITEMS_KEY,
  DISABLED_POST_BALANCE,
} from 'urpay/utils/AppContext';
import {Util} from 'urpay/utils/index';

import useConsentCheck from 'src/features/dashboard/useConsentCheck';
import {
  setFamilyPermission,
  SetIsTabsShowing,
  setLoyaltyDetails,
} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {entitledDashboardItems} from './utils/util';
import {showModal} from 'src/features/dashboard/utils/util';
import {DASHBOARD_MODAL_NAME} from 'src/features/dashboard/constants';
import {showModal as showModalV2} from 'src/v2/features/dashboard/utils/util';
import {DASHBOARD_MODAL_NAME as DASHBOARD_MODAL_NAME_V2} from 'src/v2/features/dashboard/constants';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import { URPAY_CONTACTS_CHAT_ROUTE, useChatUnreadCount } from 'src/v2/features/urpayContactsChat';

const useController = () => {
  const [isRefresh, setIsRefresh] = useState(false);
  const userWallets = useSelector(getUserWallets);
  useConsentCheck();
  const chatUnreadCount = useChatUnreadCount()

  const dispatch = useDispatch();

  const navigation = useNavigation<any>();

  const fetchKidRequiredData = async () => {
    if (!AppContext.isKidMode()) return;
    await getFamilyPermissions();
  };

  const fetchRequiredData = async () => {
    const response = await API.API_Calls.Loyalty.loyaltyDetails({});
    if (!response?.withError) {
      dispatch(setLoyaltyDetails(response.body));
    }

    await fetchKidRequiredData();
  };

  // fetch the balance
  async function getBalance() {
    await Util.SharedProcess.GetWalletDetails(userWallets?.[0]?.id, true);
  }

  // pullToRefresh
  const pullToRefresh = useCallback(async () => {
    setIsRefresh(true);
    API.invalidatePostUrls();
    Util.SharedProcess.GetWalletDetails(userWallets?.[0]?.id, true);
    setTimeout(() => setIsRefresh(false), 3000);
  }, [userWallets]);

  const refreshPage = useCallback(() => {
    setIsRefresh(true);
    setTimeout(() => {
      setIsRefresh(false);
    }, 1);
  }, []);

  // listener to refresh the balance
  useEffect(() => {
    let event = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.ON_POST_REQUEST_COMPLETED,
      (data) => {
        const value = AppContext.get(DISABLED_POST_BALANCE);
        if (!value) {
          getBalance();
        }
      }
    );
    return () => {
      event.remove();
    };
  }, []);

  // show and hide the navbar for good...
  useFocusEffect(
    useCallback(() => {
      dispatch(SetIsTabsShowing(true));
      return () => {};
    }, [])
  );

  // fetch data and check consent
  useEffect(() => {
    fetchRequiredData();
  }, []);

  // adding a Listener to refresh once the customization is done
  useEffect(() => {
    const removeDashboardItem = DeviceEventEmitter.addListener(
      DASHBOARD_ITEMS_KEY,
      refreshPage
    );

    return () => {
      removeDashboardItem.remove();
    };
  }, [refreshPage]);

  const DashboardItems = useMemo(() => {
    return entitledDashboardItems();
  }, [isRefresh]);

  const getFamilyPermissions = async () => {
    //loading the family permission from local storage
    let familyMemberPermissions = [];
    try {
      const familyMemberPermissionsDetails = await AsyncStorage.getItem(
        'familyMemberPermissions'
      );

      if (familyMemberPermissionsDetails) {
        familyMemberPermissions = JSON.parse(
          familyMemberPermissionsDetails ?? ''
        );
        dispatch(setFamilyPermission(familyMemberPermissions));
      }
    } catch (err) {
      console.error('getFamilyMemberPermissions', err);
    }

    try {
      const res = await API.API_Calls.Family.getFamilyMemberPermissions({
        invalidateCache: true,
      });

      if (!isEqual(familyMemberPermissions, res.familyPermissions)) {
        dispatch(setFamilyPermission(res.familyPermissions));

        AsyncStorage.setItem(
          'familyMemberPermissions',
          JSON.stringify(res.familyPermissions || [])
        );
      }
    } catch (err) {
      console.error('getFamilyMemberPermissions', err);
    }
  };

  // Show Modals
  const showBlockModal = () => {
    showModal(DASHBOARD_MODAL_NAME.BLOCK_USER);
  };

  const showKidBlockedModal = () => {
    showModalV2(DASHBOARD_MODAL_NAME_V2.KID_BLOCKED);
  };

  const navToScan = () => {
    navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER, {
      screen: PrivateRoutes.TRANSFERS.W2W_TRANSFER.QR_CODE,
    });
  };

  const navToNotifications = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.NOTIFICATIONS);
  };

    const navigateToChat = useCallback(() => {
      navigation.push(URPAY_CONTACTS_CHAT_ROUTE);
    }, [navigation]);
  return {
    isRefresh,
    DashboardItems,
    pullToRefresh,
    showBlockModal,
    showKidBlockedModal,
    navToScan,
    navToNotifications,
    chatUnreadCount,
    navigateToChat
  };
};

export default useController;
