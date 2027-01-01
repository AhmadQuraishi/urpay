import * as React from 'react';
import {useCallback, useMemo} from 'react';
import {View} from 'react-native';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {ProductImagesSliderTemplate, ProductImagesSliderProps} from './types';
import {useTheme} from 'src/Theme/useTheme';
import FastImage from 'react-native-fast-image';
import {getScaleSize, getScreenWidth} from 'urpay/utils/dimensionsUtil';
import CarouselWithIndicator from 'src/v2/features/marketplace/components/carouselWithIndicator';
import Card from 'src/v2/components/atoms/card';
import {Util} from 'urpay/utils/index';

const defaultImage = require('src/assets/img/defaultImgOption1.png');

const ProductImagesSlider = ({
  images,
  template = ProductImagesSliderTemplate.FULL_WIDTH,
  withPagination = true,
}: ProductImagesSliderProps) => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const isOneItem = images?.length === 1;
  const {ITEM_WIDTH, start, end, imageStyles} = useMemo(() => {
    switch (template) {
      case ProductImagesSliderTemplate.FULL_WIDTH:
        return {
          ITEM_WIDTH:
            Util.Functions.GetDeviceDimensions().width -
            AppStylesV2.page_padding * 2,
          start: 0,
          end: AppStylesV2.page_padding * 2,
          imageStyles: {
            width: getScreenWidth(90),
            height: getScaleSize(188),
          },
        };
      case ProductImagesSliderTemplate.CONTAINED_WIDTH:
        return {
          ITEM_WIDTH:
            Util.Functions.GetDeviceDimensions().width -
            AppStylesV2.page_padding,
          start: 0,
          end: AppStylesV2.page_padding * 2,
          imageStyles: {
            width: getScreenWidth(90),
            height: getScaleSize(88),
          },
        };
    }
  }, [template, AppStylesV2]);

  const renderComponent = useCallback(
    ({item}: {item: string}) => {
      const isPlaceHolder = !item;
      return (
        <View style={styles.imageWrapper}>
          <FastImage
            source={isPlaceHolder ? defaultImage : {uri: item}}
            style={[imageStyles, isPlaceHolder && styles.imageWithBG]}
            resizeMode={isPlaceHolder ? 'cover' : 'contain'}
          />
        </View>
      );
    },
    [imageStyles, styles]
  );
  if (isOneItem) {
    return renderComponent({item: images[0]});
  }

  return (
    <Card style={styles.sliderContainer}>
      <CarouselWithIndicator
        data={images}
        renderItem={renderComponent}
        start={start}
        end={end}
        withPagination={withPagination}
        itemWidth={ITEM_WIDTH}
        isCenter
      />
    </Card>
  );
};

export default ProductImagesSlider;
