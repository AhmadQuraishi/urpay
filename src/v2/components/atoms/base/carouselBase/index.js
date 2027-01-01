import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { FlatList, I18nManager, Platform, Animated, View } from 'react-native';
import AnimatedCell from './cells/animatedcell';
import cell from './cells/cell';
import styles from './carousel.style';
import DashboardCell from './cells/DashboardCell';
import { ScrollView } from 'react-native-gesture-handler';
import _ from 'lodash';

const CarouselBase = React.forwardRef((props, ref) => {
  const { accessibilityLabel, testID } = props;
  const ITEM_WIDTH = props.itemWidth || props.width;
  const isRTL = I18nManager.isRTL;
  const isIOS = Platform.OS === 'ios';
  const isParallax = props.mode == 'parallax';

  // Simple initial state like v1 carousel - always start at 0
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const timeoutSnapToItem = React.useRef(null);
  const carouselRef = React.useRef();
  const scrollX = React.useRef(new Animated.Value(1)).current;
  const ListView = React.useMemo(
    () =>
      props.scrollViewEnabled
        ? ScrollView
        : isParallax
        ? Animated.FlatList
        : FlatList,
    [props.mode]
  );
  const CellView = isParallax ? AnimatedCell : cell;

  // Empty layout handler to match v1 (no initial scroll logic)
  const handleLayout = React.useCallback(() => {}, []);

  if (isIOS && isRTL)
    React.useEffect(() => {
      setTimeout(() => {
        if (props.data && props.data.length > 0) scrollTo(0, null, false);
      }, 64);
    }, [props.data?.length, scrollTo]);

  //Move to the next item
  const next = () => {
    let index = selectedIndex + 1;
    // index = isRTL ? props.data.length - index - 1 : index;
    // if (!!props.data && props.data?.length > 0 && index >= props.data.length)
    //   return;
    // carouselRef.current.scrollToIndex({animated: true, index});
    scrollTo(index);
  };

  //Move to the prev item
  const prev = () => {
    let index = selectedIndex - 1;
    // index = isRTL ? props.data.length - index - 1 : index;
    // if (!!props.data && props.data?.length > 0 && index < 0) return;
    // carouselRef.current.scrollToIndex({animated: true, index});
    scrollTo(index);
  };

  const scrollTo = (toIndex, viewPosition, animated = true) => {
    if (isNaN(toIndex)) {
      return;
    }
    if (!props.data || props.data.length === 0) {
      console.warn(
        'Carousel',
        'scrollTo',
        `No data found to use scrollTo ${toIndex}!`
      );
      return;
    }

    if (props.scrollViewEnabled || props.useScrollToOffset) {
      const indexByPlatform = isIOS ? toIndex : props.data.length - toIndex - 1;
      const index = isRTL ? indexByPlatform : toIndex;

      if (!!props.data && props.data?.length > 0 && index < 0) {
        return;
      }

      const extraSpaceByPlatform = isIOS
        ? 0
        : props?.customExtraWidth ?? props.width - ITEM_WIDTH;
      const extraSpace = isRTL
        ? extraSpaceByPlatform
        : props.customExtraWidth || 0;
      if (props.useScrollToOffset) {
        carouselRef.current.scrollToOffset({
          offset: index * ITEM_WIDTH - extraSpace,
          animated,
        });
      } else {
        carouselRef.current.scrollTo({
          x: index * ITEM_WIDTH - extraSpace,
          y: 0,
          animated: animated,
        });
      }
    } else {
      // iOS RTL: No reversal needed, Android RTL: Needs reversal
      const index = isRTL && !isIOS ? props.data.length - toIndex - 1 : toIndex;
      if (!!props.data && props.data?.length > 0 && index < 0) {
        return;
      }
      carouselRef.current?.scrollToIndex?.({
        animated: animated,
        index,
        viewPosition,
      });
    }
  };
  //the interface's methods
  React.useImperativeHandle(ref, () => ({
    next: () => {
      // if (isRTL) {
      //   prev();
      // } else {
      //   next();
      // }

      next();
    },
    prev: () => {
      // if (!isRTL) {
      //   prev();
      // } else {
      //   next();
      // }
      prev();
    },
    scrollTo: (toIndex, viewPosition, animated = true) => {
      scrollTo(toIndex, viewPosition, animated);
      // if (isNaN(toIndex)) {
      //   console.warn(
      //     'Carousel',
      //     'scrollTo',
      //     `scrollTo ${toIndex} Not a Number!`,
      //   );
      //   return;
      // }
      // if (!props.data || props.data.length === 0) {
      //   console.warn(
      //     'Carousel',
      //     'scrollTo',
      //     `No data found to use scrollTo ${toIndex}!`,
      //   );
      //   return;
      // }
      // const index = isRTL ? props.data.length - toIndex - 1 : toIndex;
      // carouselRef.current.scrollToIndex({animated: true, index});
    },
  }));

  //Handler to detect the current index
  const handleScroll = React.useCallback((e) => {
    let index = Math.round(e.nativeEvent.contentOffset.x / ITEM_WIDTH);

    if (isRTL) {
      const factor = props.isCardCell ? 2 : 1;
      index =
        Math.round(e.nativeEvent.contentSize.width / ITEM_WIDTH) -
        factor -
        index;
    }

    if (index != selectedIndex) {
      setSelectedIndex(index);
      //Debounce the invoking of onSnapToItem while the user is scrolling fast.
      if (props.onSnapToItem) {
        if (timeoutSnapToItem.current) {
          clearTimeout(timeoutSnapToItem.current);
          timeoutSnapToItem.current = null;
        }

        timeoutSnapToItem.current = setTimeout(() => {
          props.onSnapToItem(index);
        }, 10);
      }
    }
  });

  const onScrollEvent = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    {
      useNativeDriver: true,
      listener: handleScroll,
    }
  );

  const onScroll = isParallax ? onScrollEvent : handleScroll;

  const renderServicesItem = React.useCallback(({ index }) => {
    const itemsForCell = [
      props.data[index * 2],
      props.data[index * 2 + 1],
    ].filter(Boolean); // Removes undefined or any other falsy value
    if (itemsForCell.length === 0) {
      return null;
    }
    return (
      <DashboardCell
        {...getTestId('DashboardCell.6923029e-d1a6-4f11-9cca-4b845568a9d7')}
        {...props}
        items={itemsForCell}
        index={index}
        selectedIndex={selectedIndex}
      />
    );
  });

  const renderItem = React.useCallback((item) => (
    <CellView
      {...getTestId(
        'CellView.9215f798-fa44-4aca-9093-796d867ba425.' + item.index
      )}
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      scrollX={scrollX}
      {...item}
      {...props}
      selectedIndex={selectedIndex}
    />
  ));

  return (
    <ListView
      {...getTestId('ListView.cae18a85-cf62-4778-b9d2-95d139245142')}
      onScroll={onScroll}
      onLayout={handleLayout}
      ref={carouselRef}
      horizontal={true}
      pagingEnabled
      // initialScrollIndex={}
      keyExtractor={(item, index) => index}
      snapToAlignment={isParallax ? 'center' : 'start'}
      snapToInterval={ITEM_WIDTH}
      decelerationRate="fast"
      showsHorizontalScrollIndicator={false}
      disableIntervalMomentum={true}
      disableScrollViewPanResponder={false}
      bounces={false}
      data={props.data}
      width={props.width}
      height={props.height}
      removeClippedSubviews={false}
      onScrollToIndexFailed={() => {}}
      getItemLayout={(data, index) => ({
        length: ITEM_WIDTH,
        offset: ITEM_WIDTH * index,
        index,
      })}
      contentContainerStyle={[
        isParallax
          ? styles(props).contentContainerParallax
          : styles(props).contentContainer,
      ]}
      snapToOffsets={props.data.map(
        (x, i) =>
          i * ITEM_WIDTH -
          (isParallax
            ? (props.width - ITEM_WIDTH) / 2 - 16
            : props?.showBothCards
            ? (props.width - ITEM_WIDTH) / 2 - (props.snapOffset || 0)
            : props.snapOffset || 0)
      )}
      {...props}
      renderItem={props.isServices ? renderServicesItem : renderItem}
    >
      {props.scrollViewEnabled && (
        <View
          {...getTestId('View.b5a9d7f0-122c-4dd7-8e6b-774783b56dab')}
          style={{ flexDirection: 'row' }}
        >
          {props.data.map((item, index) => {
            return props.isServices
              ? renderServicesItem({ item, index })
              : renderItem({ item, index }); //<View
            // {...getTestId('View.47d9bc5f-8dfc-473d-9b79-01e73bea46d4')}
            // >{props.renderItem({item, index})}</View>;
          })}
        </View>
      )}
    </ListView>
  );
});

export default React.memo(CarouselBase, (prevProps, nextProps) => {
  return (
    _.isEqual(prevProps.data, nextProps.data) &&
    prevProps.activeIndex === nextProps.activeIndex
  );
});
