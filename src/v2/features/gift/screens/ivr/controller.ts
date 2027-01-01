import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {useCallback, useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';

type RouteParams = {
  requestId?: string;
  amount?: string;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const requestId = route.params?.requestId || '';
  const amount = route.params?.amount;

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));

    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, [dispatch]);

  // Old gift IVR: close returns the user to the gift dashboard.
  const navigateToDashboard = useCallback(() => {
    navigation.navigate(PRV_Routes.GIFT.DASHBOARD);
  }, [navigation]);

  // IVR verified successfully: go to the gift success (thank you) page.
  const onSuccess = useCallback(() => {
    navigation.navigate(PRV_Routes.GIFT.SUCCESS, {amount});
  }, [navigation, amount]);

  // IVR rejected/failed/expired: notify the user, then return to the dashboard.
  const onFailed = useCallback(() => {
    dispatch(SetToast(t('IVR.alert'), 'danger'));
    navigation.navigate(PRV_Routes.GIFT.DASHBOARD);
  }, [dispatch, t, navigation]);

  return {
    requestId,
    onSuccess,
    onFailed,
    popScreen: navigateToDashboard,
  };
};

export default useController;
