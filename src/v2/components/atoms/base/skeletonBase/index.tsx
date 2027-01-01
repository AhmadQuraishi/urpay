import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { useTheme } from 'src/Theme/useTheme';

type ISkeletonBaseProps = {
  skeletonShape: React.ReactNode;
  borderRadius?: number;
};

const SkeletonBase: React.FC<ISkeletonBaseProps> = ({
  skeletonShape,
  borderRadius,
}) => {
  const {AppStylesV2} = useTheme()
  return (
    <SkeletonPlaceholder
      borderRadius={borderRadius ?? AppStylesV2.border_radius_24}
      backgroundColor={AppStylesV2.skeleton_primary}
      highlightColor={AppStylesV2.skeleton_secondary}
      speed={750}>
      <>{skeletonShape}</>
    </SkeletonPlaceholder>
  );
};

export default React.memo(SkeletonBase);
