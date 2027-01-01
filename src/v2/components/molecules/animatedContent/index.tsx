import React, { useCallback, useRef, useState, useMemo } from 'react';
import { ScrollView, View, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import styles from './styles';
import type { IAnimatedContentProps } from './types';
import { getScreenHight, getScreenWidth } from 'urpay/utils/dimensionsUtil';

const AnimatedContent = ({
  type = 'default',
  topChild,
  bottomChild,
}: IAnimatedContentProps) => {
  const viewStyles = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const { bottom } = useSafeAreaInsets();
  const innerScrollViewRef = useRef<ScrollView>(null);
  const mainScrollViewRef = useRef<ScrollView>(null);
  const [innerScrollEnabled, setInnerScrollEnabled] = useState(false);


  // Memoize device dimensions to avoid recalculating on every render
  const SCREEN_HEIGHT = useRef(Dimensions.get('window').height).current;
  const SCROLL_VIEW_HEIGHT = SCREEN_HEIGHT * 1.1
  const INNER_SCROLL_MINIMUM_HEIGHT = SCROLL_VIEW_HEIGHT;
  const MAIN_SCROLL_DISABLE_THRESHOLD = 100;

  const innerScrollViewContentHeight = useRef(0);

  const mainScrollContentStyle = useMemo(
    () => [
      viewStyles.contentContainerStyle,
      { height: SCROLL_VIEW_HEIGHT },
    ],
    [viewStyles.contentContainerStyle, SCROLL_VIEW_HEIGHT]
  );

  const detailsContainerStyle = useMemo(
    () => [
      viewStyles.detailsContainer,
      { paddingBottom: Math.max(bottom, AppStylesV2.page_padding) },
    ],
    [viewStyles.detailsContainer, bottom, AppStylesV2.page_padding]
  );

  const onScroll = useCallback(
    (event: any) => {
      const { y } = event.nativeEvent.contentOffset;
      if (y > 50) {
        setInnerScrollEnabled(true);
      } else {
        setInnerScrollEnabled(false);
      }
    },
    []
  );

  const onMomentumScrollEnd = useCallback((event: any) => {
    const { y } = event.nativeEvent.contentOffset;
    const shouldDisableMainScrollViewScrolling =
      SCROLL_VIEW_HEIGHT - innerScrollViewContentHeight.current <=
      INNER_SCROLL_MINIMUM_HEIGHT;

    if (y >= MAIN_SCROLL_DISABLE_THRESHOLD && shouldDisableMainScrollViewScrolling) {
      setInnerScrollEnabled(true);
    } else if (y <= 0) {
      setInnerScrollEnabled(false);
      innerScrollViewRef.current?.scrollTo?.({
        x: 0,
        y: 0,
        animated: true,
      });
    }
  }, [SCROLL_VIEW_HEIGHT, INNER_SCROLL_MINIMUM_HEIGHT, MAIN_SCROLL_DISABLE_THRESHOLD]);

  const innerScrollViewOnScroll = useCallback((event: any) => {
    const { y } = event.nativeEvent.contentOffset;
    if (y <= 0) {
      setInnerScrollEnabled(false);
      mainScrollViewRef.current?.scrollTo?.({ x: 0, y: 0, animated: true });
      innerScrollViewRef.current?.scrollTo?.({
        x: 0,
        y: 0,
        animated: true,
      });
    }
  }, []);

  const onInnerScrollContentSizeChange = useCallback(
    (contentWidth: number, contentHeight: number) => {
      innerScrollViewContentHeight.current = contentHeight;
    },
    []
  );



  return (
    <View style={[viewStyles.mainContainer, viewStyles[type]]}>
      <ScrollView
        bounces={false}
        ref={mainScrollViewRef}
        style={viewStyles.scrollViewContainer}
        contentContainerStyle={mainScrollContentStyle}
        // scrollEnabled={!innerScrollEnabled}
        onMomentumScrollEnd={onMomentumScrollEnd}
        onScroll={onScroll}
        scrollEventThrottle={16}
        snapToInterval={getScreenWidth(90) * 0.7}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
      >

        <View style={viewStyles.topChild}>
          {topChild}
        </View>


        <View style={detailsContainerStyle}>
          <View style={viewStyles.dragHandle}>
            <View
              style={viewStyles.dragHandleBar}
            />
          </View>
          <ScrollView
            nestedScrollEnabled={true}
            onScroll={innerScrollViewOnScroll}
            scrollEnabled={innerScrollEnabled}
            onContentSizeChange={onInnerScrollContentSizeChange}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={false}
            bounces={false}
            ref={innerScrollViewRef}
            style={viewStyles.content}
          >
            {bottomChild}
          </ScrollView>
        </View>
      </ScrollView >
    </View >
  );
};

export default React.memo(AnimatedContent);