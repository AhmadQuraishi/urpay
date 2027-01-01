import {
  LayoutChangeEvent,
  View as RNView,
  StyleProp,
  Text,
  ViewStyle,
} from 'react-native';
import React, { memo, useCallback, useMemo, useState } from 'react';
import { on } from 'events';
import Lottie from 'src/v2/components/atoms/media/lottie';
import { useTheme } from 'src/Theme/useTheme';
import styles from './styles';
export interface IViewProps {
  skeleton?: boolean;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onLayout?: (event: LayoutChangeEvent) => void;
}
const View = ({ children, style, skeleton = false, onLayout }: IViewProps) => {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const { AppStylesV2 } = useTheme();
  const showSkeleton = skeleton && dimension.width > 0 && dimension.height > 0;
  const onLayoutChange = useCallback((event: LayoutChangeEvent) => {
    onLayout?.(event);
    if (showSkeleton) {
      return;
    }
    const { width, height } = event.nativeEvent.layout;
    if (width > dimension.width || height > dimension.height) {
      setDimension({ width, height });
    }
  }, [dimension, showSkeleton, onLayout]);

  const skeletonShape = useMemo(() => {
    const viewStyle = styles(AppStylesV2);
    return (
      <RNView style={[viewStyle.skeletonContainer, { height: dimension.height, width: dimension.width }]}>
        <RNView
          style={[
            viewStyle.skeletonShape,
            { height: dimension.height - 6, width: dimension.width - 6 },
          ]}
        >
          <Lottie
            name="SkeletonPlaceholder"
            style={{ height: dimension.height - 6, width: dimension.width - 6 }}
            colorFilters={[
              { keypath: 'Base', color: AppStylesV2.skeleton_primary },
              { keypath: 'Shimmer', color: AppStylesV2.skeleton_secondary },
            ]}
          />
        </RNView>
      </RNView>
    );
  }, [dimension, AppStylesV2]);

  return (
    <RNView style={style} onLayout={onLayoutChange}>
      {showSkeleton ? skeletonShape : children}
    </RNView>
  );
};

export default memo(View);
