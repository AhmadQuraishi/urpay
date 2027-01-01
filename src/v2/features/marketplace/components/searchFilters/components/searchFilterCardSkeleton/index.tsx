import * as React from 'react';
import { View } from 'react-native';
import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';

import style from './styles';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

interface IStoreFrontButtonSkeletonProps {
  showImage?: boolean;
}
const SearchFilterCardSkeleton = ({ showImage = true }: IStoreFrontButtonSkeletonProps): React.Node => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const renderTabs = () => {
    return [1, 2, 3].map((tab, key) => {
      const isFirstTab = tab === 1;
      return (
        <View
          key={key}
          style={[styles.tabWrapper, isFirstTab && styles.selectedTabWrapper]}>
          <SkeletonPlaceholder
            borderRadius={50}
            backgroundColor={
              isFirstTab
                ? AppStylesV2.skeleton_primary
                : AppStylesV2.skeleton_secondary
            }
            speed={1000}>
            <SkeletonPlaceholder.Item style={styles.cellContainer}>
              {showImage && <SkeletonPlaceholder.Item style={styles.circle} />}
              <SkeletonPlaceholder.Item style={styles.label} />
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        </View>
      );
    });
  };
  return (
    <View  style={styles.container}>
      {renderTabs()}
    </View>
  );
};

export default SearchFilterCardSkeleton;
