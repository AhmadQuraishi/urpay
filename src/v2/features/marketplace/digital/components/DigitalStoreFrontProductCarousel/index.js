// @flow

import * as React from 'react';
import {useCallback, useImperativeHandle, useMemo, useRef} from 'react';
import {View, Image} from 'react-native';
import Carousel from 'src/components/Reanimated.Carousel/carousel';
import type {DigitalStoreFrontProductCarouselProps} from './types';
import {Util} from 'src/util';
import {
  type DigitalStoreFrontProduct,
  MediaGalleryEntryRole,
  type ProductCustomAttributeValue,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {
  getImagePathForType,
  getPriceToRenderOverCard,
  getProductImageFullPath,
} from 'src/v2/features/marketplace/digital/util';
import style from './styles';
import StoreFrontProductCarouselSkelton from './StoreFrontProductCarouselSkelton';
import {tryParseJsonString} from 'src/v2/features/marketplace/digital/util';
import Text from 'src/components/TextV2/TextV2';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {AmountCurrency} from 'src/components/AmountCurrency';

const SCREEN_WIDTH = Util.Functions.GetDeviceDimensions().width;
const ratio = 127 / 84;
const ITEM_WIDTH = SCREEN_WIDTH * 0.45;
const ITEM_HEIGHT = ITEM_WIDTH / ratio;
const defaultImage = require('src/assets/img/defaultImgOption1.png');

const DigitalStoreFrontProductCarousel: React$AbstractComponent<
  DigitalStoreFrontProductCarouselProps,
  any,
> = React.forwardRef(
  (
    {
      products,
      selectedIndex,
      onProductFocusedChanged,
      onLayout,
      productDetailsMapping,
    }: DigitalStoreFrontProductCarouselProps,
    ref,
  ) => {
    const {AppStylesV2} = useTheme();
    const styles = useStyle(style);
    const {t} = useTranslation();

    const scrollRef = useRef(null);

    const carouselData = useMemo(() => {
      return (
        products?.map((product) => {
          if (product?.sku && productDetailsMapping?.[product.sku]) {
            const productDetails = productDetailsMapping[product?.sku];
            return {
              ...(product ?? {}),
              is_in_stock: productDetails?.extension_attributes?.is_in_stock,
            };
          }
          return product ?? [];
        }) ?? []
      );
    }, [products, productDetailsMapping]);

    useImperativeHandle(ref, () => ({
      scrollTo: (index: number) => {
        scrollRef?.current?.scrollTo?.(index, null, false);
      },
      onSnapToItem,
    }));

    const renderItem = ({item}: {item: DigitalStoreFrontProduct}) => {
      if (!item) {
        return null;
      }
      const image = getImagePathForType(
        item.media_gallery_entries ?? [],
        MediaGalleryEntryRole.Image,
      );
      const imageUrl = getProductImageFullPath(image ?? '');

      const {finalPrice} = Util.Functions.calculatePrice(
        item?.special_from_date,
        item?.special_to_date,
        item?.special_price,
        item?.price,
      );

      const storeFrontName = tryParseJsonString<ProductCustomAttributeValue>(
        item?.vendor_country ?? '',
      )?.label;

      const priceToRender = getPriceToRenderOverCard(
        finalPrice ?? item?.price ?? null,
      );
      const isItemOutOfStock = !(item?.is_in_stock ?? true);
      return (
        <View
          
          style={[
            styles.cell,
            {
              height: ITEM_HEIGHT,
            },
            isItemOutOfStock && styles.reducedOpacity,
          ]}>
          <Image
            
            source={imageUrl ? {uri: imageUrl} : defaultImage}
            style={styles.flexFill}
            resizeMode="cover"
          />
          <View
            
            style={styles.priceHolder}>
            <View
              
              style={styles.flexRow}>
              {!!priceToRender && (
                <AmountCurrency
                  currency={t('general.sar')}
                  amount={priceToRender}
                  amountColor={AppStylesV2.content_inverted}
                  currencyColor={AppStylesV2.content_inverted}
                  currencyStyle={{marginBottom: 2}}
                  amountSize={16}
                  currencySize={10}
                  index={0}
                />
              )}
              {/* <Text
                
                size="18"
                color={AppStylesV2.content_inverted}
                weight="bold">
                {priceToRender}
              </Text>
              <Text
                
                size="12"
                color={AppStylesV2.content_inverted}
                style={styles.currencyStyles}>
                {t('general.sar')}
              </Text> */}
            </View>
            <Text
              
              size="7"
              color={AppStylesV2.content_inverted}>
              {storeFrontName}
            </Text>
          </View>
        </View>
      );
    };

    const onSnapToItem = useCallback(
      (index: number) => {
        const sku = (
          carouselData?.find?.((product) => product?.index === index) ??
          carouselData?.[index]
        )?.sku;
        onProductFocusedChanged?.(sku ?? '');
      },
      [carouselData],
    );

    const onReady = () => {
      setTimeout(() => {
        scrollRef?.current?.scrollTo?.(selectedIndex, null, false);
      }, 256);
    };
    if (
      !carouselData ||
      !Array.isArray(carouselData) ||
      carouselData.length < 1
    ) {
      return (
        <StoreFrontProductCarouselSkelton
          
        />
      );
    }

    return (
      <View
        
        onLayout={onLayout}>
        <Carousel
          
          isCardCell
          useScrollToOffset={true}
          onLayout={onReady}
          ref={scrollRef}
          data={carouselData}
          renderItem={renderItem}
          itemWidth={ITEM_WIDTH}
          itemHeight={ITEM_HEIGHT + 80}
          onSnapToItem={onSnapToItem}
          width={SCREEN_WIDTH}
          mode="parallax"
          modeConfig={{minScale: 0.75}}
          snapToOffsets={carouselData.map(
            (_: any, i: number) => i * ITEM_WIDTH,
          )}
          parallaxCardPropVerticalOffset={0}
          contentContainerStyle={styles.imagesCarousel}
          customExtraWidth={1}
          windowSize={carouselData?.length ?? 200}
        />
      </View>
    );
  },
);

export default DigitalStoreFrontProductCarousel;
