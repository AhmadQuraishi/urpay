import React, { memo } from 'react';
import {
  Platform,
  Pressable as PressableRN,
  PressableProps,
} from 'react-native';
import { Pressable as PressableGH } from 'react-native-gesture-handler';
import { useIsInsideBottomSheet } from 'src/v2/components/organisms/bottomSheet/BottomSheetContext';

export interface ITouchableOpacityProps extends PressableProps {}

const TouchableOpacity = (props: ITouchableOpacityProps) => {
  const isInsideBottomSheet = useIsInsideBottomSheet();
  const PressableComponent =
    isInsideBottomSheet && Platform.OS === 'android'
      ? (PressableGH as React.ComponentType<PressableProps>)
      : (PressableRN as React.ComponentType<PressableProps>);

  return <PressableComponent {...props} />;
};

export default memo(TouchableOpacity);
