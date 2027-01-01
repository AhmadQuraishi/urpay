import {useEffect, useState} from 'react';
import {PremiumPeriodType} from 'src/v2/features/premium/api/premium.types';
import {useDispatch} from 'react-redux';
import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';
import {
  PremiumNavigationProp,
  PremiumStackParamList,
} from 'src/v2/features/premium/routes/types';

export const usePremiumPlanController = () => {
  const [loading, setLoading] = useState(true);
  const [periods, setPeriods] = useState<PremiumPeriodType[]>([]);

  const dispatch = useDispatch();
  const navigation = useNavigation<PremiumNavigationProp>();
  const route = useRoute<RouteProp<PremiumStackParamList, 'PremiumPlans'>>();

  const activePlanCode = route.params?.premiumInfo?.periodCode;

  useEffect(() => {
    getPeriods();
  }, []);

  const getPeriods = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.PremiumV2.getPremiumPeriods({
        offset: 0,
        limit: 10,
      });
      if (response.withError) {
        throw response;
      }
      setPeriods(response?.body?.periods || []);
    } catch (e: any) {
      console.error({getPeriodsError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    periods,
    activePlanCode,
  };
};
