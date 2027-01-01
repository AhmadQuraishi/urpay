import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import { Util } from 'urpay/utils/index';
import { View } from 'react-native';
import { useTheme } from 'src/Theme/useTheme';
import CarouselBase from '../base/carouselBase';

type Props = {
  data: any;
  itemHeight: number;
  itemWidth: number;
  renderItem: ({item, index}: {item: any,index: number}) => void;
  start?: number;
  end?: number;
  isCenter?: boolean;
  onSnapToItem?: any;
  isGrid?: boolean;
  divider?: number;
  gap?: number;
  mode?: 'parallax' | 'default';
  modeConfig?: any;
  emptyView?: any;
  initialScrollIndex?: number;
  activeIndex?: number;
  contentContainerStyle?: any;
};

const Carousel = React.forwardRef<any, Props>(({
  data,
  itemHeight,
  itemWidth,
  renderItem,
  onSnapToItem,
  isGrid,
  divider = 0,
  isCenter,
  start,
  end,
  gap,
  mode,
  modeConfig,
  emptyView,
  initialScrollIndex,
  activeIndex,
  contentContainerStyle,
}, ref) => {
  const { AppStylesV2 } = useTheme();
  const width = Util.Functions.GetDeviceDimensions().width;
  const calculatedSnapOffset = isCenter
    ? (width - (itemWidth + divider)) / 2
    : 0;

  const RenderItemWrapper = React.useCallback(({item, index}) => {

    return (
      <View
        {...getTestId(`View.996ab40c-3e31-4c44-9463-b5bdda671146.${index}`)}
        style={{ marginEnd: gap }}>
        {renderItem({item, index})}
      </View>
    );
  }, [renderItem, gap]);

   return (
     <CarouselBase
       ref={ref}
       {...getTestId('Carousel.ff8df5b6-d2a3-4ba8-9777-2bc00be65e49')}
      contentContainerStyle={[
        {
          paddingStart: start ?? AppStylesV2.page_padding,
          paddingEnd: end ?? AppStylesV2.page_padding,
        },
        contentContainerStyle,
      ]}
       data={data}
       renderItem={RenderItemWrapper}
       itemWidth={itemWidth}
       width={width}
       height={itemHeight}
       snapOffset={calculatedSnapOffset}
       onSnapToItem={onSnapToItem}
       isServices={isGrid}
       mode={mode}
       modeConfig={modeConfig}
       ListEmptyComponent={emptyView}
       initialScrollIndex={initialScrollIndex}
       activeIndex={activeIndex}
     />
   );
});
export default Carousel;