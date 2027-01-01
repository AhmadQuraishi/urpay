import * as React from 'react';
import { useMemo, useState, useCallback } from 'react';
import { ScrollView } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import {
  DigitalProductCustomAttribute,
  MarketplaceProduct,
  MarketplaceProductType,
  type DMPWishlistItem,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {
  getWishlistItems,
  toggleWishlistItem,
} from 'src/v2/features/marketplace/digital/util/wishlistUtil';
import { calculateDiscount } from 'src/v2/features/marketplace/digital/util';
import { getDigitalProductAttribute } from 'src/v2/features/marketplace/digital/util';
import { getScaleSize, getScreenWidth } from 'urpay/utils/dimensionsUtil';
import FastImage from 'react-native-fast-image';
import type { DigitalProductDetailsCardProps } from './types';
import style from './styles';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Card from 'src/v2/components/atoms/card';
import Button from 'src/v2/components/atoms/button';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Carousel from 'src/v2/components/atoms/carousel';
import Indicator from 'src/v2/components/atoms/indicator';
import Divider from 'src/v2/components/atoms/divider';
import { DIVIDER_TYPES } from 'src/v2/components/atoms/divider/constants';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import Quantity from 'src/v2/features/marketplace/components/quantity';
import MotivatingTagFactory from 'src/v2/features/marketplace/components/MotivatingTagFactory';
import TextWithViewMore from 'src/v2/features/marketplace/physical/components/TextWithViewMore';
import DigitalProductDetailsCardSkeleton from './DigitalProductDetailsCardSkeleton';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

const DigitalProductDetailsCard = ({
  product,
  scrollViewRef,
  scrollEnabled = true,
  addQuantity,
  quantity,
  onScroll,
  onContentSizeChange,
  onSharePressed,
  offerDetails,
  zainVoice,
  containerStyle,
}: DigitalProductDetailsCardProps) => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const { t } = useTranslation();
  const [wishlistUpdatePending, setWishlistUpdatePending] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const { name, sku, price, extension_attributes } = product ?? {};

  const isOneItem = offerDetails?.images?.length === 1;
  const sliderConfig = {
    SCREEN_WIDTH: getScreenWidth(),
    ITEM_WIDTH: isOneItem ? getScreenWidth(90) : getScreenWidth(83),
    ITEM_HEIGHT: getScaleSize(88),
    defaultImage: require('src/assets/img/defaultImgOption1.png'),
  };

  const categoryName = useMemo(() => {
    return (
      extension_attributes?.product_categories?.[0] ??
      getDigitalProductAttribute(
        product ?? null,
        DigitalProductCustomAttribute.Categories,
        'label'
      ) ??
      null
    );
  }, [extension_attributes?.product_categories, product]);

  const isItemOutOfStock = useMemo(() => {
    return !(extension_attributes?.is_in_stock ?? true);
  }, [extension_attributes?.is_in_stock]);

  const { specialPrice, description } = useMemo(() => {
    if (product) {
      const productDiscount = calculateDiscount(product);
      return {
        ...productDiscount,
        description:
          getDigitalProductAttribute(
            product,
            DigitalProductCustomAttribute.Description
          ) ?? '',
      };
    }
    return {
      price: 0,
      discount: undefined,
      discountPercentage: undefined,
      specialPrice: undefined,
      description: '',
    };
  }, [product]);

  const wishlistItem: DMPWishlistItem | null =
    useSelector((state) => state?.DMPWishlist?.wishlistItems?.[sku]) ?? null;

  const toggleItemToWishlist = async () => {
    if (wishlistUpdatePending) {
      return;
    }
    try {
      setWishlistUpdatePending(true);
      await toggleWishlistItem(product as MarketplaceProduct);
      getWishlistItems(undefined, true, undefined);
    } finally {
      setWishlistUpdatePending(false);
    }
  };

  const renderPrices = () => {
    const productHasSpecialPrice = Boolean(
      specialPrice && specialPrice !== price
    );
    return (
      <View style={styles.priceRow}>
        <AmountLabel
          amount={productHasSpecialPrice ? specialPrice ?? 0 : price ?? 0}
          currency={t('digitalMarketplace.sar')}
          amountSize={'L'}
          currencySize={'S'}
          textColor={AppStylesV2.content_body}
          style={styles.amountStyles}
        />
        {productHasSpecialPrice && price && (
          <Text
            label={price?.toFixed?.(2) ?? ''}
            textSize="S"
            color={AppStylesV2.content_paragraph}
            style={styles.oldPriceStyles}
          />
        )}
      </View>
    );
  };

  const renderContent = () => {
    if (!sku) {
      return <DigitalProductDetailsCardSkeleton />;
    }
    const carousalRenderItem = ({ item }) => {
      return (
        <FastImage
          source={{ uri: item }}
          style={[styles.imageStyles, isOneItem && styles.oneItemImageStyle]}
          resizeMode={'cover'}
        />
      );
    };

    const renderDescriptionImages = () => {
      if (!offerDetails?.images || offerDetails?.images?.length < 1) {
        return null;
      }
      return (
        <View style={styles.mb16}>
          {isOneItem ? (
            carousalRenderItem({ item: offerDetails?.images[0] })
          ) : (
            <>
              <Carousel
                isCardCell={false}
                useScrollToOffset={true}
                data={offerDetails?.images}
                renderItem={carousalRenderItem}
                onSnapToItem={setSelectedIndex}
                itemWidth={sliderConfig.ITEM_WIDTH}
                itemHeight={sliderConfig.ITEM_HEIGHT}
                width={sliderConfig.SCREEN_WIDTH}
                mode="parallax"
                modeConfig={{ minScale: 0.75 }}
                parallaxCardPropVerticalOffset={0}
                customExtraWidth={1}
                windowSize={200}
              />
              <Indicator
                activeIndex={selectedIndex}
                length={offerDetails?.images?.length ?? 1}
                containerStyle={styles.indicatorContainer}
                indicatorColor={AppStylesV2.content_heading}
                indicatorItemColor={AppStylesV2.border_action}
              />
            </>
          )}
        </View>
      );
    };

    return (
      <View>
        <View style={[styles.flexRow, styles.justifySpaceBetween]}>
          <Text
            label={name ?? ''}
            textSize="L"
            weight="bold"
            numberOfLines={2}
            style={styles.productName}
          />
          {!zainVoice?.isZainTopUpTab && (
            <View style={[styles.flexRow, styles.colGap10]}>
              <Button
                onPress={onSharePressed}
                iconName="mpShareV2"
                iconFill={AppStylesV2.content_action}
                appearance="button_small"
                style={styles.favWrapper}
              />
              <Button
                disabled={wishlistUpdatePending}
                onPress={toggleItemToWishlist}
                iconName={wishlistItem ? 'mpHeartOnV2' : 'mpHeartV2'}
                iconFill={
                  wishlistItem
                    ? AppStylesV2.content_negative
                    : AppStylesV2.content_action
                }
                appearance="button_small"
                style={styles.favWrapper}
              />
            </View>
          )}
        </View>
        {!!categoryName && (
          <Text
            label={categoryName}
            textSize="XS"
            color={AppStylesV2.content_paragraph}
            style={styles.categoryName}
          />
        )}
        <View
          style={[
            styles.flexRow,
            styles.justifySpaceBetween,
            styles.quantityAndPrice,
            isItemOutOfStock && styles.reducedOpacity,
          ]}
          pointerEvents={isItemOutOfStock ? 'none' : 'auto'}
        >
          {renderPrices()}
          {!zainVoice?.isZainTopUpTab && (
            <Quantity
              qty={quantity ?? 0}
              incrementItem={addQuantity?.bind?.(null, 1) ?? (() => {})}
              decrementItem={addQuantity?.bind?.(null, -1) ?? (() => {})}
              textSize={'M'}
              plusIconName={
                isItemOutOfStock ? 'DisabledPlusSign' : 'ProductDetailsPlusSign'
              }
              minusIconName="ProductDetailsMinusSign"
              iconSize={34}
              style={styles.qtyHolder}
            />
          )}
        </View>
        {offerDetails?.isOffer && (
          <>
            <Divider
              type={DIVIDER_TYPES.DEFAULT_DIVIDER}
              style={styles.divider}
            />
            <TextWithViewMore
              title={offerDetails?.title}
              text={offerDetails?.description}
              withChevron={false}
            >
              {renderDescriptionImages()}
            </TextWithViewMore>
          </>
        )}
        <Divider type={DIVIDER_TYPES.DEFAULT_DIVIDER} style={styles.divider} />
        <Text label={t('DigitalPro.Descibe.Title')} textSize="M" />
        <Text
          label={description}
          textSize="S"
          weight="light"
          color={AppStylesV2.content_paragraph}
          style={styles.description}
        />
      </View>
    );
  };

  const renderMotivatingTag = useCallback(() => {
    const { cashback_type, cashback_value, discount_rate, is_in_stock } =
      extension_attributes ?? {};
    return (
      <View style={styles.tagHolder}>
        <MotivatingTagFactory
          productType={MarketplaceProductType.Virtual}
          size="medium"
          with_icon
          tagPayload={{
            cashback_type,
            cashback_value,
            discount_rate,
            is_in_stock,
          }}
        />
      </View>
    );
  }, [extension_attributes, styles.tagHolder]);

  return (
    <Card style={[styles.wrapper, containerStyle]}>
      <View style={[styles.mainContainer, isItemOutOfStock && styles.pt22]}>
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          scrollEnabled={scrollEnabled}
          style={styles.flexFill}
          scrollEventThrottle={16}
          contentContainerStyle={styles.contentContainerStyle}
          onScroll={onScroll}
          nestedScrollEnabled={scrollEnabled}
          onContentSizeChange={onContentSizeChange}
        >
          {renderMotivatingTag()}
          {renderContent()}
        </ScrollView>
      </View>
    </Card>
  );
};

export default DigitalProductDetailsCard;
