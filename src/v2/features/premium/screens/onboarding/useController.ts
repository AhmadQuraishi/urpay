import {useNavigation} from '@react-navigation/native';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {PremiumNavigationProp} from 'src/v2/features/premium/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {Util} from 'src/util';
import {PremiumPeriodType} from 'src/v2/features/premium/api/premium.types';
import {useDispatch} from 'react-redux';
import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';

export const useOnboardingController = () => {
  const [periods, setPeriods] = useState<PremiumPeriodType[]>([]);

  const dispatch = useDispatch();
  const navigation = useNavigation<PremiumNavigationProp>();

  const {originalPriceWithVatAmount} = periods?.[0] || {};

  useEffect(() => {
    getPeriods();
  }, []);

  const getPeriods = async () => {
    try {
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
    }
  };

  const onboarding = useMemo(() => {
    return Util.RemoteConfig.getPremiumConfigV2().onboarding || [];
  }, []);

  const onViewBenefits = useCallback(() => {
    navigation.navigate(PrivateRoutes.PREMIUM.BENEFITS, {
      minAmount: originalPriceWithVatAmount,
    });
  }, [navigation, originalPriceWithVatAmount]);

  const onGoPremium = useCallback(() => {
    navigation.navigate(PrivateRoutes.PREMIUM.PLANS, {});
  }, [navigation]);

  return {
    onboarding,
    onGoPremium,
    onViewBenefits,
  };
};
