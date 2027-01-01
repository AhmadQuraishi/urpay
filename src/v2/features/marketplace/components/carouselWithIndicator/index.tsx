
import * as React from 'react';
import { Animated, View } from 'react-native';
import { Util } from 'urpay/utils';
import _ from 'lodash';
import { useTheme } from 'src/Theme/useTheme';
import Carousel from 'src/v2/components/atoms/carousel';
import Indicator from 'src/v2/components/atoms/indicator';

const getIndicatorAlignment = (align) => {
  const alignments = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
  };

  return alignments[align] || alignments.center;
};

type Props = {
  data: React.Node[],
  renderItem: ({ item, index }: { item: any, index: number }) => void,
  withPagination: boolean,
  itemWidth?: number,
  itemHeight?: number,
  enlargeFocused?: boolean,
  contentContainerStyle?: any,
  start?: number,
  end?: number,
  divider?: number,
  isCenter?: boolean,
  isGrid?: boolean,
  gap?: number,
};
const CarouselWithIndicator = React.memo(
  (props: Props) => {
    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const scrollAnimationRef = React.useRef(new Animated.Value(0)).current;
    const selectedItem = (index: number) => {
      setSelectedIndex(index);
    };

    const { AppStylesV2 } = useTheme();

    return (
      <>
        <Carousel
          data={props.data}
          renderItem={props.renderItem}
          itemWidth={
            props.itemWidth
              ? props.itemWidth
              : Util.Functions.GetDeviceDimensions().width
          }
          start={props.start}
          end={props.end}
          divider={props.divider}
          onSnapToItem={selectedItem}
          isGrid={props?.isGrid}
          itemHeight={props.itemHeight}
          isCenter={props?.isCenter ?? false}
          gap={props?.gap}
          contentContainerStyle={props.contentContainerStyle}
        />
        {props.withPagination && (
          <View
            
            style={{
              marginTop: 16,
            }}>
            <Indicator
              
              activeIndex={selectedIndex}
              animationVar={scrollAnimationRef}
              length={
                props.data.length
              }
              indicatorItemColor={AppStylesV2.content_action}
            />
          </View>
        )}
      </>
    );
  },
  (prev, next) => _.isEqual(prev, next)
);

export default CarouselWithIndicator;