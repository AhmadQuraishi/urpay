import {useCallback, useEffect, useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {
  getUserPendingLinkToFamilyRequestsCount,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import AppContext, {CHANGE_PASSCODE} from 'urpay/utils/AppContext';
import {DeviceEventEmitter} from 'react-native';
import {Util} from 'urpay/utils/index';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useNavigation} from '@react-navigation/core';

const useController = () => {
  const navigation = useNavigation<any>();
  const pendingLinkToFamilyRequestsCount = useSelector(
    getUserPendingLinkToFamilyRequestsCount
  );
  const userWallets = useSelector(getUserWallets);

  const [familyRequestAlertVisible, setFamilyRequestAlertVisibility] = useState(
    pendingLinkToFamilyRequestsCount?.count > 0 &&
      pendingLinkToFamilyRequestsCount?.source === 'API'
  );

  async function getBalance() {
    await Util.SharedProcess.GetWalletDetails(userWallets?.[0]?.id, true);
  }

  const isFamilyRequestAlertVisible = useMemo(() => {
    const lastSeen = AppContext.get('familyRequestsPendingLastSeen');
    return (
      familyRequestAlertVisible &&
      (!lastSeen || Date.now() - lastSeen > 60000 * 5)
    );
  }, [familyRequestAlertVisible]);

  const handleCloseAlert = useCallback(() => {
    setFamilyRequestAlertVisibility(false);
    AppContext.put('familyRequestsPendingLastSeen', Date.now());
  }, []);

  const primaryButtonAction = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY, {
      screen: PrivateRoutes.FAMILY_ROUTES.FAMILY_REQUESTS_LIST,
    });
    setFamilyRequestAlertVisibility(false);
    AppContext.put('familyRequestsPendingLastSeen', Date.now());
  }, [navigation]);

  useEffect(() => {
    let event = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.ON_POST_REQUEST_COMPLETED,
      (data) => {
        const value = AppContext.get(CHANGE_PASSCODE);
        if (!value) {
          getBalance();
        }
      }
    );
    setFamilyRequestAlertVisibility(
      pendingLinkToFamilyRequestsCount?.count > 0 &&
        pendingLinkToFamilyRequestsCount?.source === 'API'
    );
    return () => {
      event.remove();
    };
  }, [pendingLinkToFamilyRequestsCount]);

  return {
    isFamilyRequestAlertVisible,
    handleCloseAlert,
    pendingLinkToFamilyRequestsCount,
    primaryButtonAction,
  };
};

export default useController;
