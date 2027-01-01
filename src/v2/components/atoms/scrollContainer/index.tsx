import React from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  RefreshControlProps,
  ScrollView,
  StyleProp,
  ViewStyle,
} from 'react-native';

interface IScrollContainerProps {
  children: React.ReactNode;
  isHorizontal?: boolean;
  scrollEnabled?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  scrollEventThrottle?: number;
  bounces?: boolean;
  onScrollEndDrag?: ((event: NativeSyntheticEvent<NativeScrollEvent>) => void) | undefined
  onScroll?:
    | ((event: NativeSyntheticEvent<NativeScrollEvent>) => void)
    | undefined;

  refreshControl?:
    | React.ReactElement<
        RefreshControlProps,
        string | React.JSXElementConstructor<any>
      >
    | undefined;
}

const ScrollContainer = React.forwardRef<ScrollView, IScrollContainerProps>(({
  children,
  style,
  contentStyle,
  isHorizontal = false,
  scrollEnabled = true,
  scrollEventThrottle,
  bounces = true,
  refreshControl,
  onScroll,
  onScrollEndDrag
}, ref) => {
  return (
    <ScrollView
      ref={ref}
      refreshControl={refreshControl}
      onScrollEndDrag={onScrollEndDrag}
      overScrollMode={bounces ? 'always' : 'never'}
      onScroll={onScroll}
      bounces={bounces}
      nestedScrollEnabled
      scrollEventThrottle={scrollEventThrottle}
      horizontal={isHorizontal}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      scrollEnabled={scrollEnabled}
      contentContainerStyle={[
        {flexDirection: isHorizontal ? 'row' : 'column'},
        contentStyle,
      ]}
      style={style}>
      {children}
    </ScrollView>
  );
});

export default React.memo(ScrollContainer);
