import * as React from 'react';
import { View } from 'react-native';
import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';
import style from './styles';
import Divider from 'src/v2/components/atoms/divider';
import { DIVIDER_TYPES } from 'src/v2/components/atoms/divider/constants';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

const DigitalProductDetailsCardSkeleton = (): React.ReactNode => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  return (
    <View style={styles.container}>
      <SkeletonPlaceholder
        borderRadius={8}
        backgroundColor={AppStylesV2.skeleton_primary}
        speed={1000}
      >
        <SkeletonPlaceholder.Item style={{ width: 200, height: 20, marginBottom: 16 }} />
        <SkeletonPlaceholder.Item style={{ width: 108, height: 16, marginBottom: 34 }} />
      </SkeletonPlaceholder>

      <View style={styles.flexRow}>
        <SkeletonPlaceholder
          borderRadius={8}
          backgroundColor={AppStylesV2.skeleton_primary}
          speed={1000}
        >
          <SkeletonPlaceholder.Item style={{ width: 108, height: 16 }} />
        </SkeletonPlaceholder>

        <SkeletonPlaceholder
          borderRadius={8}
          backgroundColor={AppStylesV2.skeleton_primary}
          speed={1000}
        >
          <View style={styles.quantityButtons}>
            <SkeletonPlaceholder.Item style={styles.skeletonCircle} />
          </View>
        </SkeletonPlaceholder>
      </View>
      <Divider type={DIVIDER_TYPES.DEFAULT_DIVIDER} style={styles.divider} />
      <SkeletonPlaceholder
        borderRadius={8}
        backgroundColor={AppStylesV2.skeleton_primary}
        speed={1000}
      >
        <SkeletonPlaceholder.Item style={{ width: 108, height: 16, marginBottom: 12 }} />
        <SkeletonPlaceholder.Item style={{ width: 320, height: 20, marginBottom: 12 }} />
        <SkeletonPlaceholder.Item style={{ width: 300, height: 16, marginBottom: 12 }} />
        <SkeletonPlaceholder.Item style={{ width: 234, height: 16, marginBottom: 12 }} />
      </SkeletonPlaceholder>
    </View>
  );
};

export default DigitalProductDetailsCardSkeleton;
