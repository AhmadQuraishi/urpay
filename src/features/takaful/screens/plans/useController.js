// @flow
import React, {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';

import {PrivateRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';

const useController = () => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [plans, setPlans] = useState<TakafulPlanType[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const dispatch = useDispatch();

  React.useEffect(() => {
    getPlans();
  }, []);

  const getPlans = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Takaful.getTakafulPlans({
        InsuranceTypeId: 1,
      });
      if (response.withError === true) {
        throw response;
      }
      setPlans(response.body.insuranceProducts || {});
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  const onPresNext = useCallback(() => {
    navigation.navigate(PrivateRoutes.TAKAFUL.POLICY_FORM, {
      selectedPlane: plans[activeIndex],
    });
  }, [navigation, plans, activeIndex]);

  return {
    t,
    AppStylesV2,
    plans,
    setPlans,
    loading,
    setLoading,
    onPresNext,
    activeIndex,
    setActiveIndex,
    getPlans,
  };
};
export default useController;
