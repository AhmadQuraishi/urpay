// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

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
    <View
      {...getTestId('View.bf7e9034-b50c-40e0-80d7-bdac6bad5f8d')}
      style={[styles.container, containerStyles, AppStylesV2.shadow()]}>
      <SkeletonPlaceholder
        {...getTestId(
          'SkeletonPlaceholder.f016e6d5-749d-4946-bae0-36244213ac82'
        )}
        borderRadius={4}
        backgroundColor={AppStylesV2.skeleton_primary}>
        <View
          {...getTestId('View.5815e358-c13d-443b-9e2d-226f1e8e84ad')}
          style={styles.image}
        />
        <View
          {...getTestId('View.170471ec-ea73-421d-be91-edce070d436d')}
          style={styles.label}
        />
        <View
          {...getTestId('View.b5441c24-cccf-46a9-a87a-f32bfdba74f5')}
          style={styles.smallLabel}
        />
      </SkeletonPlaceholder>
      <View
        {...getTestId('View.177318c8-b0a3-49c7-8b1a-bc31b1f1dbf9')}
        style={styles.containerRow}>
        <View {...getTestId('View.b451c444-738d-44e8-919e-efb031233231')}>
          <SkeletonPlaceholder
            {...getTestId(
              'SkeletonPlaceholder.93f6b70a-d9dc-483f-bfcc-f9ef415adaa4'
            )}
            borderRadius={4}
            backgroundColor={AppStylesV2.skeleton_primary}>
            <View
              {...getTestId('View.d58a49b9-d8ff-449c-9844-af62fd4f32aa')}
              style={styles.label}
            />
            <View
              {...getTestId('View.7e598486-a24f-4379-b522-fe3844dc69ad')}
              style={styles.smallLabel}
            />
          </SkeletonPlaceholder>
        </View>
        <SkeletonPlaceholder
          {...getTestId(
            'SkeletonPlaceholder.97e896ec-41fb-42d8-8180-b9f722f35ed0'
          )}
          borderRadius={4}
          backgroundColor={AppStylesV2.skeleton_primary}>
          <View
            {...getTestId('View.3bd67243-2596-4299-bc28-3e71e166f0a5')}
            style={styles.circle}
          />
        </SkeletonPlaceholder>
      </View>
    </View>
  );
};
