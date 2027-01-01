import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {getUserConsumerId} from 'urpay/redux/redux.selectors/userDetails.selector';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {CardUtils} from 'src/v2/features/cards/util';
import {useCallback, useMemo} from 'react';
import {Util} from 'src/util';
import {usePreloadAd} from 'src/v2/features/advertisements/hooks/useAdController';
import {
  PremiumNavigationProp,
  PremiumStackParamList,
} from 'src/v2/features/premium/routes/types';
import {usePremiumTier} from 'src/hooks/usePremiumTier';
import {resetTheme} from 'src/Theme/util';
import moment from 'moment';
import {getUserWallets} from 'src/redux/redux.selectors';

const usePremiumOTPController = () => {
  const dispatch = useDispatch();
  const {isPremiumTier} = usePremiumTier();
  const userConsumerId = useSelector(getUserConsumerId);

  usePreloadAd(PrivateRoutes.PREMIUM.PLANS);

  const route = useRoute<RouteProp<PremiumStackParamList, 'PremiumOTP'>>();
  const navigation = useNavigation<PremiumNavigationProp>();

  const {totalAmount, pin, periodCode, activePlanCode, isSignatureIssued} =
    route.params || {};

  const userWallets = useSelector(getUserWallets);

  const OTPParams = useMemo(() => {
    return {
      sourceWalletNumber: userWallets[0].id,
      AMOUNT: Util.Functions.MoneyFormat(Number(totalAmount)).toString(),
      DATE_TIME: moment(new Date())
        .locale('en')
        .format('YYYY-MM-DD hh:mm:ss')
        .toString(),
    };
  }, [totalAmount, userWallets]);

  const onGetTierUpdates = useCallback(async () => {
    try {
      await Util.SharedProcess.GetConsumerDetails(userConsumerId, true);
    } catch (e: any) {
      console.error({onGetTierUpdatesError: e, message: e?.message});
    }
  }, [userConsumerId]);

  const onExecutePremium = useCallback(async () => {
    try {
      const encryptedPin = await CardUtils.Functions.EncryptPin(pin);
      const caller = isPremiumTier
        ? 'updatePremiumPlan'
        : 'confirmPremiumSubscriptions';
      const response = await API.API_Calls.PremiumV2[caller]({
        periodCode: periodCode,
        cardPin: encryptedPin!,
      });
      if (response.withError) {
        throw response;
      }
      await onGetTierUpdates();
      resetTheme(Util.Constants.TIER_CODES.PREMIUM);
      navigation.navigate(PrivateRoutes.PREMIUM.SUCCESS, {
        amount: totalAmount,
        activePlanCode,
        isSignatureIssued,
      });
    } catch (e: any) {
      console.error({onExecutePremiumError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      navigation.goBack();
    }
  }, [
    dispatch,
    isPremiumTier,
    navigation,
    onGetTierUpdates,
    periodCode,
    pin,
    totalAmount,
    activePlanCode,
    isSignatureIssued,
  ]);

  return {onSubmit: onExecutePremium, OTPParams};
};

export default usePremiumOTPController;
