// @flow

import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';
import type {EGiftBannerProps} from './types';
import {GiftBanner} from 'src/v2/features/marketplace/digital/components/GiftBanner';

import * as React from 'react';
import {useMemo} from 'react';
import {View} from 'react-native';
import styles from './styles';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {useTheme} from 'src/Theme/useTheme';
import {useDispatch, useSelector} from 'react-redux';
import {SetDMPGiftMode} from 'urpay/redux/redux.actions';
import {getDMPGiftModeProps} from 'urpay/redux/redux.selectors';

const EGiftBanner = ({
  placeholder,
  cartItems,
  cartTotal,
  index,
}: EGiftBannerProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const shouldRenderPlaceholder = useMemo(() => {
    return placeholder || cartItems?.some?.((item) => item.placeholder);
  }, [placeholder, cartItems]);
  const giftMode = useSelector(getDMPGiftModeProps);
  const renderBanner = React.useCallback(() => {
    return (
      <GiftBanner
        
        title={t('EVoucher.Banner.Title')}
        subtitle={t('EVoucher.Banner.Description')}
        onPress={() => {
          dispatch(
            SetDMPGiftMode({
              ...giftMode,
              checkOutData: {
                products: cartItems,
                cartTotal: {total: cartTotal},
              },
              enteredFromNormalStore: true,
            })
          );
          navigation.navigate(MarketPlaceRoutesList.DIGITAL.GIFT_CONTACTS_LIST);
        }}
        style={styles.giftBanner}
        index={index}
      />
    );
  }, [cartItems, cartTotal]);

  const renderPlaceholder = React.useCallback(() => {
    return (
      <SkeletonPlaceholder
        
        borderRadius={12}
        backgroundColor={AppStylesV2.skeleton_secondary}>
        <SkeletonPlaceholder.Item
          
          width={'100%'}
          height={67}
          borderRadius={12}
        />
      </SkeletonPlaceholder>
    );
  }, []);

  return (
    <View
      
      style={styles.container}>
      {shouldRenderPlaceholder ? renderPlaceholder() : renderBanner()}
    </View>
  );
};

export default EGiftBanner;
