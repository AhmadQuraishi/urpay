import {useNavigation} from '@react-navigation/core';
import {
  PremiumNavigationProp,
  PremiumStackParamList,
} from 'src/v2/features/premium/routes/types';
import {RouteProp, useRoute} from '@react-navigation/native';
import type {PremiumValidateResType} from 'src/v2/features/premium/api/premium.types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export const usePremiumConfirmController = () => {
  const navigation = useNavigation<PremiumNavigationProp>();
  const route =
    useRoute<RouteProp<PremiumStackParamList, 'PremiumConfirmation'>>();

  const {info, plan, activePlanCode} = route.params || {};
  const {discountedPriceWithVatAmount, newSignatureCardFlag} = (info ||
    {}) as PremiumValidateResType;
  const {originalPriceWithVatAmount} = plan || {};

  const totalAmount =
    discountedPriceWithVatAmount ?? originalPriceWithVatAmount;

  const onConfirm = () => {
    const screen = newSignatureCardFlag
      ? PrivateRoutes.PREMIUM.SET_PIN
      : PrivateRoutes.PREMIUM.OTP;
    navigation.navigate(screen, {
      pin: '',
      totalAmount,
      periodCode: plan.periodCode,
      activePlanCode,
      isSignatureIssued: !!newSignatureCardFlag,
    });
  };

  return {
    onConfirm,
  };
};
