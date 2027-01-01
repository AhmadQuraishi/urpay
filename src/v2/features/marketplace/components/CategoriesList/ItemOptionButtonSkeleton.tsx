import * as React from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import {useTheme} from 'src/Theme/useTheme';
import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';

const ItemOptionButtonSkeleton = ({
  index,
  invertSkeletonColors,
}: {
  index: number,
  invertSkeletonColors?: boolean,
}): any => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const skeletonColor = invertSkeletonColors
    ? AppStylesV2.skeleton_primary
    : AppStylesV2.skeleton_secondary;

  return (
    <View
      
      key={index}
      style={styles.placeholderItem}>
      <SkeletonPlaceholder borderRadius={12} backgroundColor={skeletonColor}>
        <SkeletonPlaceholder.Item style={styles.placeholderSquare} />
      </SkeletonPlaceholder>
      <SkeletonPlaceholder borderRadius={12} backgroundColor={skeletonColor}>
        <SkeletonPlaceholder.Item style={styles.placeholderText} />
      </SkeletonPlaceholder>
    </View>
  );
};

export default ItemOptionButtonSkeleton;
