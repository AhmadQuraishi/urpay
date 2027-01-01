import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { PrivateRoutes } from 'src/routes/RoutesList';
import { getSavedCards } from 'urpay/redux/redux.selectors/SavedCards.selectors';
import { useTopupContext } from '../../context/topupContext';
import { IAmountLabelProps } from 'src/v2/components/atoms/amountLabel';
import useMokafaaData from 'src/v2/hooks/useMokafaaData';
import { Platform } from 'react-native';
import { useTheme } from 'src/Theme/useTheme';

const useController = (viewStyle: any) => {
  const savedCards = useSelector(getSavedCards);
  const navigation = useNavigation();
  const { setFlowType, setRoute, resetTopupFlow } = useTopupContext();
  const { conversionRate, isLoading, isMokafaaEntitled } = useMokafaaData(
    true,
    true
  );
  const { AppStylesV2 } = useTheme();
  useEffect(() => {
    getLoayalyConversionRate();
  }, []);

  useFocusEffect(
    useCallback(() => {
      resetTopupFlow();
    }, [resetTopupFlow])
  );

  const getLoayalyConversionRate = async () => {};

  const paymentMethods = useMemo(() => {
    const config: any[] = [];
    if (Platform.OS === 'ios') {
      config.push({
        titleLabel: { key: 'neoC&P.TopupM.Label1' },
        subTitleLabel: { key: 'neoC&P.TopupM.Hint1' },
        icons: [{ name: 'ApplePay', fill: viewStyle.applePayIconColor }],
        onPress: () => navigateToNextScreen('APPLE_PAY'),
      });
    }
    config.push({
      titleLabel: { key: 'neoC&P.TopupM.Label2' },
      subTitleLabel: {
        key: 'neoC&P.TopupM.Hint2',
        interpolationMap: { value: savedCards.length || 0 },
      },
      icons: [
        { name: 'VisaCard', fill: viewStyle.applePayIconColor },
        { name: 'Mastercard' },
        { name: AppStylesV2.isDark ? 'madaDark#revamp' : 'mada-logo-v2' },
      ],
      onPress: () => navigateToNextScreen('CARD'),
    });
    if (isMokafaaEntitled) {
      config.push({
        titleLabel: { key: 'neoC&P.TopupM.Label3' },
        subTitleLabel: {
          key: 'neoC&P.TopupM.Hint3',
          interpolationMap: { value: conversionRate || 0 },
        },
        amount: {
          amount: 1,
          currency: 'SAR',
          amountSize: 'S',
          currencySize: 'S',
          decimalSize: 'XS',
        } as IAmountLabelProps,
        icons: [
          { name: AppStylesV2.isDark ? 'mokafaaDark#revamp' : 'mokafaaLoylty' },
        ],
        onPress: () => navigateToNextScreen('LOYALTY'),
      });
    }
    return config;
  }, [
    AppStylesV2,
    conversionRate,
    isMokafaaEntitled,
    viewStyle,
    savedCards.length,
  ]);

  const navigateToNextScreen = (flowType: 'APPLE_PAY' | 'CARD' | 'LOYALTY') => {
    setFlowType(flowType);
    switch (flowType) {
      case 'APPLE_PAY':
        navigation.navigate(PrivateRoutes.TOPUP.TOPUP_APPLE_PAY as never);
        break;
      case 'CARD':
        if (savedCards.length > 0) {
          setRoute(PrivateRoutes.TOPUP.SELECT_CARD);
          navigation.navigate(PrivateRoutes.TOPUP.SELECT_CARD as never);
        } else {
          setRoute(PrivateRoutes.TOPUP.SCAN_CARD);
          navigation.navigate(PrivateRoutes.TOPUP.SCAN_CARD as never);
        }
        break;
      case 'LOYALTY':
        navigation.navigate(PrivateRoutes.TOPUP.LOYALTY.AMOUNT as never);
        break;
    }
  };
  const navigateToSettings = useCallback(() => {
    navigation.navigate(PrivateRoutes.TOPUP.SETTINGS as never);
    setRoute(PrivateRoutes.TOPUP.SETTINGS);
  }, [navigation]);

  return {
    navigateToNextScreen,
    paymentMethods,
    isLoading,
    navigateToSettings,
  };
};

export default useController;
