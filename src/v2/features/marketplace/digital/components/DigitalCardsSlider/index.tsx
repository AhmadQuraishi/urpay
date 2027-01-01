import type {DigitalCardsSliderProps} from './types';

import React, {useMemo} from 'react';

import {Util} from 'urpay/utils/index';
import style from './styles';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import CarouselWithIndicator from 'src/v2/features/marketplace/components/carouselWithIndicator';

const ITEM_WIDTH = Util.Functions.GetDeviceDimensions().width * 0.47;

function DigitalCardsSlider<T>({
  data,
  renderItem,
  gap,
}: DigitalCardsSliderProps<T>): React$Element<any, any> {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const pairedData = useMemo(() => {
    const pairs: Array<[T, T | null]> = [];
    for (let i = 0; i < data.length; i += 2) {
      pairs.push([data[i], data[i + 1] ?? null]);
    }
    return pairs;
  }, [data]);

  const renderComponent = ({
    item,
    index: pairIndex,
  }: {
    item: [T, T | null];
    index: number;
  }) => {
    const [product, nextProduct] = item;
    const index = pairIndex * 2;
    const nextIndex = index + 1;

    return (
      <View  style={styles.itemsRow}>
        {product ? (
          renderItem({item: product, index})
        ) : (
          <View  style={styles.fill} />
        )}
        {nextProduct ? (
          renderItem({item: nextProduct, index: nextIndex})
        ) : (
          <View  style={styles.fill} />
        )}
      </View>
    );
  };

  return (
    <CarouselWithIndicator
      data={pairedData}
      renderItem={renderComponent}
      withPagination
      itemWidth={ITEM_WIDTH * 2}
      contentContainerStyle={styles.cardsSlider}
      indicatorItemColor={AppStylesV2.border_action}
      gap={gap || 14}
    />
  );
}

export default DigitalCardsSlider;
