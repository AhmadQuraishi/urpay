import React from 'react';
import type {StyleProp, ViewStyle} from 'react-native';
import {View} from 'react-native';
import styles from './style';
import {useStyle} from 'src/Theme/useStyle';
import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';

type Props = {
  style?: StyleProp<ViewStyle>;
};

const QuantitySkeleton = ({style}: Props) => {
  const quantityStyles = useStyle(styles);

  return (
    <SkeletonPlaceholder borderRadius={4}>
      <View style={[quantityStyles.main, style]}>
        <SkeletonPlaceholder.Item width={28} height={28} borderRadius={100} />
        <SkeletonPlaceholder.Item
          width={28}
          height={28}
          marginHorizontal={13.5}
          borderRadius={100}
        />
        <SkeletonPlaceholder.Item width={28} height={28} borderRadius={100} />
      </View>
    </SkeletonPlaceholder>
  );
};

export default QuantitySkeleton;
