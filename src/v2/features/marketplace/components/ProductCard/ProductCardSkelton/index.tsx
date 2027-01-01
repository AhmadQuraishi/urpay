
import * as React from 'react';
import {View} from 'react-native';
import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';

import style from './styles';
import type {ProductCardSkeltonProps} from './types';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const ProductCardSkelton = ({
  containerStyles,
}: ProductCardSkeltonProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  return (
    <View style={[styles.container, containerStyles]}>
      {/* Image Section with overlays */}
      <View style={styles.imageWrapper}>
        <SkeletonPlaceholder backgroundColor={AppStylesV2.skeleton_primary}>
          <SkeletonPlaceholder.Item style={styles.image} />
        </SkeletonPlaceholder>

        {/* Top buttons container */}
        <View style={styles.topButtonContainer}>
          <SkeletonPlaceholder backgroundColor={AppStylesV2.skeleton_secondary}>
            <SkeletonPlaceholder.Item style={styles.topBadge} />
          </SkeletonPlaceholder>

          <SkeletonPlaceholder backgroundColor={AppStylesV2.skeleton_secondary}>
            <SkeletonPlaceholder.Item style={styles.heartCircle} />
          </SkeletonPlaceholder>
        </View>

        {/* Motivating tag at bottom-right */}
        <SkeletonPlaceholder backgroundColor={AppStylesV2.skeleton_secondary}>
          <SkeletonPlaceholder.Item style={styles.motivatingTag} />
        </SkeletonPlaceholder>
        <SkeletonPlaceholder backgroundColor={AppStylesV2.skeleton_primary}>
          <SkeletonPlaceholder.Item style={styles.cartButtonCircle} />
        </SkeletonPlaceholder>
      </View>

      {/* Content Section */}
      <View style={styles.nameWrapper}>
        <SkeletonPlaceholder
          backgroundColor={AppStylesV2.skeleton_primary}
          borderRadius={20}>
          {/* Brand label */}
          <SkeletonPlaceholder.Item style={styles.brandLabel} />
          {/* Product name (2 lines) */}
          <SkeletonPlaceholder.Item style={styles.productName} />
          {/* Category label */}
          <SkeletonPlaceholder.Item style={styles.categoryLabel} />
          {/* Starting from label */}
          <SkeletonPlaceholder.Item style={styles.startingFromLabel} />
          {/* Price row */}
          <View style={styles.priceRow}>
            <SkeletonPlaceholder.Item style={styles.priceLabel} />
            <SkeletonPlaceholder.Item style={styles.oldPriceLabel} />
            <SkeletonPlaceholder.Item style={styles.discountLabel} />
          </View>
        </SkeletonPlaceholder>
      </View>
    </View>
  );
};
