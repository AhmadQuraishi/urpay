import {useCallback, useRef, useState} from 'react';
import {useMemo} from 'react';
import {useTranslation} from 'react-i18next';

import languageUtil from 'src/util/languageUtil';
import {usePremiumTier} from 'src/hooks/usePremiumTier';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import {PremiumNavigationProp} from 'src/v2/features/premium/routes/types';
import {useDispatch} from 'react-redux';
import {SetToast} from 'src/redux/redux.actions';
import API from 'src/api';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {PremiumPeriodType} from 'src/v2/features/premium/api/premium.types';

export type ControllerProps = {
  plan: PremiumPeriodType;
  loading?: boolean;
  activePlanCode?: string;
};

export const usePlanItemController = (props: ControllerProps) => {
  const [validating, setValidating] = useState(false);

  const modalRef = useRef<BottomSheetRef>(null);
  const insufficientRef = useRef<BottomSheetRef>(null);

  const {plan, activePlanCode} = props;

  const {isPremiumTier} = usePremiumTier();

  const {
    descriptionAr,
    descriptionEn,
    durationInMonth = 0,
    originalPriceWithVatAmount,
  } = plan || {};

  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation<PremiumNavigationProp>();

  const description = languageUtil.GetVariableTranslation({
    en: descriptionEn,
    ar: descriptionAr,
  });

  const subTitle = useMemo(() => {
    if (durationInMonth === 1) {
      return t('neoC&P.PremPlan.Label3');
    }
    if (durationInMonth === 12) {
      return t('urPTiers.PremiumUser.Lable6', {
        amount: originalPriceWithVatAmount,
      });
    }
    return t('urPTiers.PremiumUser.Lable5', {
      amount: originalPriceWithVatAmount,
      value: durationInMonth,
    });
  }, [t, durationInMonth, originalPriceWithVatAmount]);

  const onPressSelect = useCallback(async () => {
    try {
      if (isPremiumTier) {
        return navigation.navigate(PrivateRoutes.PREMIUM.CONFIRMATION, {
          info: {},
          plan,
          activePlanCode,
        });
      }
      setValidating(true);
      const response = await API.API_Calls.PremiumV2.validatePremium({
        periodCode: plan.periodCode,
      });
      if (response.withError) {
        throw response;
      }
      const {newSignatureCardFlag, isEligible} = response.body || {};
      if (!newSignatureCardFlag && !isEligible) {
        modalRef.current?.open();
      } else {
        navigation.navigate(PrivateRoutes.PREMIUM.CONFIRMATION, {
          info: response.body,
          plan,
          activePlanCode,
        });
      }
    } catch (e: any) {
      console.error({onPressSelectError: e, message: e?.message});
      if (e?.errorCode === API.CONSTANTS.ERRORS.INSUFFICIENT_BALANCE) {
        insufficientRef.current?.open();
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    } finally {
      setValidating(false);
    }
  }, [dispatch, isPremiumTier, navigation, plan, activePlanCode]);

  const onBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return {
    validating,
    description,
    modalRef,
    insufficientRef,
    subTitle,
    onBack,
    onPressSelect,
  };
};
