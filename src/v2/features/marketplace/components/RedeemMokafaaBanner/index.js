// @flow

import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';
import type {RedeemMokafaaBannerProps} from './types';

import * as React from 'react';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {analytics} from 'src/analytics';
import styles from './styles';
import {useTranslation} from 'react-i18next';
import {useFocusEffect, useNavigation, useRoute} from '@react-navigation/core';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useSelector} from 'react-redux';
import {getLoyaltyDetails, getUserWallets} from 'urpay/redux/redux.selectors';
import AppContext, {
  DESTINATION_ROUTE_ADD_MONEY_FLOW,
} from 'urpay/utils/AppContext';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';
import MokafaaBanner from 'src/v2/features/marketplace/digital/components/MokafaaBanner';
import MarketPlaceRoutesList from '../../routes/RoutesList';

const RedeemMokafaaBanner = ({
  placeholder,
  containerStyles,
}: RedeemMokafaaBannerProps): React.Node => {
  const [loading, setIsLoading] = useState(false);
  const [notEligible, setNotEligible] = useState(false);
  const {t} = useTranslation();
  const loyaltyDetails = useSelector(getLoyaltyDetails);
  const userWallets = useSelector(getUserWallets);
  const navigation = useNavigation();
  const routeParams = useRoute().params;
  const {AppStylesV2} = useTheme();

  const fetchBalanceAndRate = useCallback(async () => {
    setIsLoading(true);
    try {
      const [balanceResponse, validationResponse] = await Promise.all([
        API.API_Calls.Payments.getLoyaltyBalance(
          {},
          {invalidateCache: true, enabled: true, TTL: 6 * 60 * 60}
        ),
        API.API_Calls.Payments.loyaltyPointTopupValidate({
          amount: 1,
          currency: 'SAR',
          walletNum: userWallets[0].id,
          txnType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY,
        }),
      ]);

      setNotEligible(balanceResponse.withError || validationResponse.withError);
    } catch (e) {
      setNotEligible(true);
    } finally {
      setIsLoading(false);
    }
  }, [userWallets]);

  useFocusEffect(
    useCallback(() => {
      fetchBalanceAndRate();
    }, []),
    []
  );

  const shouldRenderPlaceholder = useMemo(
    () => placeholder || loading,
    [placeholder, loading]
  );

  const onPress = useCallback(() => {
    AppContext.put(DESTINATION_ROUTE_ADD_MONEY_FLOW, {
      name: PrivateRoutes.MAIN_TABS.MARKET_PLACE,
      params: {
        screen: MarketPlaceRoutesList.MARKETPLACE_CHECKOUT,
        params: routeParams,
      },
    });
    navigation.navigate('TopUpRoutes', {
      screen: PrivateRoutes.TOPUP.LOYALTY.AMOUNT,
    });
  }, [navigation, routeParams]);

  const renderBanner = useCallback(
    () => (
      <TouchableOpacity
        onPress={() => {
          analytics.onButtonPress('RedeemMokafaaBanner');
          onPress();
        }}>
        <MokafaaBanner />
      </TouchableOpacity>
    ),
    [onPress]
  );

  const renderPlaceholder = useCallback(
    () => (
      <SkeletonPlaceholder
        borderRadius={12}
        backgroundColor={AppStylesV2.skeleton_secondary}>
        <SkeletonPlaceholder.Item
          width={'100%'}
          height={67}
          borderRadius={12}
        />
      </SkeletonPlaceholder>
    ),
    []
  );

  if (shouldRenderPlaceholder) {
    return (
      <View style={[styles.container, containerStyles]}>
        {renderPlaceholder()}
      </View>
    );
  }

  if (notEligible) {
    return null;
  }

  return (
    <View style={[styles.container, containerStyles]}>{renderBanner()}</View>
  );
};

export default RedeemMokafaaBanner;
