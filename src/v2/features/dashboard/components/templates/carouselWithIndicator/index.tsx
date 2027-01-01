import React from 'react';
import {Animated} from 'react-native';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import Carousel from 'src/v2/components/atoms/carousel';
import Indicator from 'src/v2/components/atoms/indicator';

interface ICarouselWithIndicatorProps<T> {
  data: T[];
  itemWidth?: number;
  itemHeight?: number;
  start?: number;
  end?: number;
  gap?: number;
  isCenter?: boolean;
  mode?: 'parallax' | 'default';
  modeConfig?: any;
  isGrid?: boolean;
  withPagination?: boolean;
  customOnSnapToItem?: (index: number) => void;
  renderItem: (item: T, index: number) => React.ReactNode;
}

function DashboardCarousel<T>({
  data,
  renderItem,
  itemWidth = getScreenWidth() - 60,
  itemHeight = 128,
  start,
  end,
  isCenter,
  gap = 16,
  mode,
  withPagination,
  isGrid,
  modeConfig,
  customOnSnapToItem,
}: ICarouselWithIndicatorProps<T>) {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const scrollAnimationRef = React.useRef(new Animated.Value(0)).current;
  const {AppStylesV2} = useTheme();

  const handleSnapToItem = (index: number) => {
    setSelectedIndex(index);
    customOnSnapToItem?.(index);
  };

  return (
    <>
      <Carousel
        data={data}
        renderItem={renderItem}
        itemWidth={itemWidth}
        start={start}
        end={end}
        onSnapToItem={handleSnapToItem}
        itemHeight={itemHeight}
        isCenter={isCenter}
        gap={gap}
        mode={mode}
        modeConfig={modeConfig}
        isGrid={isGrid}
      />

      {withPagination && (
        <Indicator
          {...getTestId('IndicatorV2.2e8ff44e-b7aa-43c3-9811-8a5f744f09a1')}
          activeIndex={selectedIndex}
          animationVar={scrollAnimationRef}
          length={isGrid ? Math.round(data.length / 2) : data.length}
          indicatorcolor={AppStylesV2.content_heading}
          indicatorItemColor={AppStylesV2.primary}
        />
      )}
    </>
  );
}

const CarouselWithIndicator = React.memo(
  DashboardCarousel
) as typeof DashboardCarousel;

export default CarouselWithIndicator;
