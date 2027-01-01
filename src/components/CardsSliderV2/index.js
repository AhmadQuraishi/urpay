// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Animated, View} from 'react-native';
import {Util} from 'urpay/utils';
import {IndicatorV2} from './indicatorV2';
import _ from 'lodash';
import StandardCarousel from '../StandardCarousel/StandardCarousel';
import {useTheme} from 'src/Theme/useTheme';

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
  renderItem: () => void,
  withPagination: boolean,
  itemWidth?: number,
  itemHeight?: number,
  enlargeFocused?: boolean,
  contentContainerStyle?: any,
  start?: number,
  end?: number,
  divider?: number,
  isCenter?: Boolean,
  gap?: number,
};
export const CardsSliderV2 = React.memo(
  (props: Props) => {
    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const scrollAnimationRef = React.useRef(new Animated.Value(0)).current;
    const selectedItem = (index: number) => {
      setSelectedIndex(index);
    };

    const {AppStylesV2} = useTheme();

    return (
      <>
        <StandardCarousel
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
          isGrid={props?.isServices}
          itemHeight={props.itemHeight}
          isCenter={props?.isCenter}
          gap={props?.gap}
        />
        {props.withPagination && (
          <View
            {...getTestId('View.ad9a2c47-6b1d-412c-bece-5f740df86e3d')}
            style={{
              marginTop: 16,
              alignSelf: getIndicatorAlignment(props.indicatorAlignment),
            }}>
            <IndicatorV2
              {...getTestId('IndicatorV2.2e8ff44e-b7aa-43c3-9811-8a5f744f09a1')}
              activeIndex={selectedIndex}
              animationVar={scrollAnimationRef}
              length={
                props.isServices
                  ? Math.round(props.data.length / 2)
                  : props.data.length
              }
              indicatorcolor={AppStylesV2.content_heading}
              indicatorItemColor={props.indicatorItemColor}
            />
          </View>
        )}
      </>
    );
  },
  (prev, next) => _.isEqual(prev, next)
);
