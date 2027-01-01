import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {useCallback} from 'react';
import {PremiumStackParamList} from 'src/v2/features/premium/routes/types';

export const useConfirmPinController = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation<any>();
  const route =
    useRoute<RouteProp<PremiumStackParamList, 'PremiumConfirmPin'>>();
  const {pin} = route.params || {};

  const onSubmit = useCallback(
    (passcode: string) => {
      if (passcode !== pin) {
        dispatch(SetToast(t('cards.messages.20'), 'warning'));
        return;
      }
      navigation.navigate(PrivateRoutes.PREMIUM.OTP, route.params);
    },
    [dispatch, navigation, pin, route.params, t]
  );

  return {
    onSubmit,
  };
};
