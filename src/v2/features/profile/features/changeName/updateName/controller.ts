import {useCallback, useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {getUserConsumerId, getUserFirstNameAndLastNameBasedOnLang} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  const consumerId = useSelector(getUserConsumerId);
  const consumerName = useSelector(getUserFirstNameAndLastNameBasedOnLang);

  const [isEligible, setIsEligible] = useState(false);
  const [isEligibilityLoading, setIsEligibilityLoading] = useState(true);

  const fetchEligibility = useCallback(async () => {
    setIsEligibilityLoading(true);
    try {
      const response = await API.API_Calls.ConsumerMng.getYakeenEligibility({
        updateType: 'NAME',
      });
      
      if (response.withError) {
        throw response;
      }
      setIsEligible(Boolean(response?.body?.isEligible));
    } catch (e: any) {
      setIsEligible(false);
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      navigation.goBack();
    } finally {
      setIsEligibilityLoading(false);
    }
  }, [dispatch, navigation]);

  useEffect(() => {
    fetchEligibility();
  }, [fetchEligibility]);

  const onUpdate = useCallback(() => {
    if (!consumerId || isEligibilityLoading) {
      return;
    }
    navigation.navigate(PrivateRoutes.DASHBOARD.UPDATE_NAME_LOADING);
  }, [consumerId, isEligibilityLoading, navigation]);

  const isUpdateDisabled = useMemo(() => {
    return !consumerId || isEligibilityLoading || !isEligible;
  }, [consumerId, isEligibilityLoading, isEligible]);

  return {
    consumerName,
    onUpdate,
    isUpdateDisabled,
    isEligibilityLoading,
  };
};

export default useController;
