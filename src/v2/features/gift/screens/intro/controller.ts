import {useNavigation} from '@react-navigation/native';
import {useCallback, useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));

    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, [dispatch]);

  const handleGetStarted = useCallback(() => {
    // Directly open the new Gift dashboard
    navigation.navigate(PRV_Routes.GIFT.DASHBOARD);
  }, [navigation]);

  const handleDismiss = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return {
    handleGetStarted,
    handleDismiss,
  };
};

export default useController;
