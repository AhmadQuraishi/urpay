import {useEffect, useRef, useState, useCallback} from 'react';
import {IChoiceBarProps} from '.';
import {
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';

function useController<T>({
  initialIndex = 0,
  enablePager,
  screenWidth = 1,
  chipsList,
  onPress,
}: IChoiceBarProps<T>) {
  const {AppStylesV2} = useTheme();
  const [selectedIndex, setSelectedIndex] = useState<number>(initialIndex);
  const scrollRef = useRef<ScrollView>(null);
  const chipOffsetsRef = useRef<number[]>([]);

  const scrollToIndex = useCallback(
    (index: number, animated = true) => {
      if(!chipOffsetsRef.current?.["container"] || chipOffsetsRef.current?.["container"]?.width <= getScreenWidth(100)){
        return;
      }
      const x = chipOffsetsRef.current[index] - AppStylesV2.page_padding * 3;
      scrollRef.current?.scrollTo({x, animated})
      // requestAnimationFrame(() => {
      //   const x = chipOffsetsRef.current[index];
      //   if (x !== undefined) {
      //     scrollRef.current?.scrollTo({
      //       x: Math.max(0, x - AppStylesV2.page_padding),
      //       animated,
      //     });
      //   }
      // });
    },
    [AppStylesV2.page_padding]
  );

  useEffect(() => {
    scrollToIndex(initialIndex, true);
  }, [initialIndex]);

  // Initial scroll and selected index sync on mount
  useEffect(() => {
    if (enablePager && scrollRef.current) {
      setSelectedIndex(initialIndex);
      scrollRef.current.scrollTo({
        x: screenWidth * initialIndex,
        animated: false, // No animation on mount
      });
    }
  }, [enablePager, initialIndex, screenWidth]);

  // Scroll on selected index change
  useEffect(() => {
    if (enablePager && scrollRef.current) {
      scrollRef.current.scrollTo({
        x: screenWidth * selectedIndex,
        animated: true,
      });
    }
  }, [selectedIndex, enablePager, screenWidth]);

  const onChipPress = useCallback(
    (payload: T) => {
      const index = chipsList.findIndex((chip) => chip.payload === payload);
      if (chipsList[index]?.disabled) return;

      setSelectedIndex(index);
      scrollToIndex(index);
      onPress?.(payload);
    },
    [chipsList, onPress, scrollToIndex]
  );

  const onScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!enablePager) return;

      const offsetX = event.nativeEvent.contentOffset.x;
      const index = Math.round(offsetX / screenWidth);

      if (chipsList[index]?.disabled) {
        // Bounce back to previous valid tab
        scrollRef.current?.scrollTo({
          x: screenWidth * selectedIndex,
          animated: true,
        });
      } else if (index !== selectedIndex) {
        setSelectedIndex(index);
        onPress?.(chipsList[index].payload);
      }
    },
    [enablePager, screenWidth, chipsList, selectedIndex, onPress]
  );

  return {
    selectedIndex,
    scrollRef,
    chipOffsetsRef,
    onScrollEnd,
    onChipPress,
    scrollToIndex,
  };
}

export default useController;
