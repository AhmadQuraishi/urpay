// @flow

import {useNavigation} from '@react-navigation/core';
import * as React from 'react';
import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import Button from 'src/components/ButtonV2';
import {EmptyView} from 'src/components/emptyView';
import styles from './styles';
import type {MarketPlaceCartEmptyViewProps} from './types';
import {navigateToProductListing} from 'src/v2/features/marketplace/digital/util';
import {MarketplaceListingTemplate} from 'src/v2/features/marketplace/digital/util/types';
import {useTheme} from 'src/Theme/useTheme';

const MarketPlaceCartEmptyView = ({
  message,
  children,
}: MarketPlaceCartEmptyViewProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const description =
    message ??
    t(
      'Digitals.EmptyState.Description',
      "You haven't added any item to your cart yet."
    );

  const goToProductListing = useCallback(() => {
    navigateToProductListing(navigation, MarketplaceListingTemplate.SEARCH);
  }, []);

  return (
    <View
      
      style={styles.container}>
      <EmptyView
        
        icon={{
          name: 'BagCross',
          iconSize: 120,
          fill: 'transparent',
          stroke: AppStylesV2.border_dark,
          styles: {
            backgroundColor: AppStylesV2.skeleton_secondary,
            borderRadius: 100,
          },
        }}
        title={t('Digitals.EmptyState.Title', 'Your cart is empty')}
        description={description}
        containerStyle={styles.iconContainer}
      />
      <View
        
        style={styles.fill}>
        {children}
      </View>
      <View
        
        style={styles.fullWidth}>
        <Button
          label={t('ExploreProducts.Button')}
          action={goToProductListing}
        />
      </View>
    </View>
  );
};

export default MarketPlaceCartEmptyView;
