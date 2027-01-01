import React from 'react';
import {StyleSheet} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

import {widthPercentageToDP} from 'react-native-responsive-screen';
import getTestId from 'urpay/utils/getTestId';
import {useStyle} from 'src/Theme/useStyle';

export const Skeleton = () => {
  const styles = useStyle(style);
  return (
    <SkeletonPlaceholder
      {...getTestId('SkeletonPlaceholder.2ededafb-622b-49e0-b352-26b6cd1d3b67')}
      borderRadius={10}>
      <SkeletonPlaceholder.Item
        width={widthPercentageToDP(85)}
        height={120}
        marginHorizontal={16}
      />
    </SkeletonPlaceholder>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    topContainer: {margin: 10},
    placeholder: {paddingBottom: 30},
    placeholderOuter: {flexDirection: 'row', alignItems: 'center'},
    placeholderInner: {width: 253, height: 160, borderRadius: 16},
    contentContainer: {gap: 6},
    spaceRow: {justifyContent: 'space-between', flexDirection: 'row'},
  });
