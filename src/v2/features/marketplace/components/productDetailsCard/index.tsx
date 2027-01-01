
import * as React from 'react';
import {useMemo, useState, useCallback} from 'react';
import type {DigitalProductDetailsCardProps} from './types';
import {View} from 'react-native';
import Text from 'src/v2/components/atoms/text';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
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
import {calculateDiscount} from 'src/v2/features/marketplace/digital/util';
import {getDigitalProductAttribute} from 'src/v2/features/marketplace/digital/util';
import DigitalProductDetailsCardSkeleton from './productDetailsCardSkeleton';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import MotivatingTagFactory from 'src/v2/features/marketplace/components/MotivatingTagFactory';
import TextWithViewMore from 'src/v2/features/marketplace/physical/components/TextWithViewMore';
import FastImage from 'react-native-fast-image';
import {getScaleSize, getScreenWidth} from 'urpay/utils/dimensionsUtil';
import Card from 'src/v2/components/atoms/card';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import Carousel from 'src/v2/components/atoms/carousel';
import Indicator from 'src/v2/features/marketplace/components/carouselWithIndicator/indicator';
import Button from 'src/v2/components/atoms/button';
import style from './styles';

const ProductDetailsCard = ({
  product,
  onSharePressed,
  offerDetails,
  zainVoice,
  containerStyle,
}: DigitalProductDetailsCardProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const [wishlistUpdatePending, setWishlistUpdatePending] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const {name, sku, extension_attributes} = product ?? {};
  const isPhysical = product?.type_id === MarketplaceProductType.Simple;
  const isOneItem = offerDetails?.images?.length === 1;
  const sliderConfig = {
    SCREEN_WIDTH: getScreenWidth(),
    ITEM_WIDTH: isOneItem ? getScreenWidth(90) : getScreenWidth(83),
    ITEM_HEIGHT: getScaleSize(88),
    defaultImage: require('src/assets/img/defaultImgOption1.png'),
  };

  const {description} = useMemo(() => {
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
    useSelector((state) => state?.DMPWishlist?.wishlistItems?.[product?.sku]) ??
    null;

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

  const renderContent = () => {
    if (!sku) {
      return (
        <DigitalProductDetailsCardSkeleton
          
        />
      );
    }
    const carousalRenderItem = ({item}) => {
      return (
        <FastImage
          source={{uri: item}}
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
        <View style={[styles.mb16]}>
          {isOneItem ? (
            carousalRenderItem({item: offerDetails?.images[0]})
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
                modeConfig={{minScale: 0.75}}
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
        <View
          
          style={[styles.flexRow, styles.justifySpaceBetween]}>
          <Text
            
            textSize="L"
            weight="bold"
            numberOfLines={2}
            style={styles.productName}
            label={name}
          />
        </View>
        <PageSpace size={8} />
        {isPhysical && (
          <View style={{flexDirection: 'row'}}>
            <Text
              label={{key: 'DigitalPro.Tech.Label5'}}
              color={AppStylesV2.content_paragraph}
              textSize="XS"
            />
            <Text
              label={`: ${product?.extension_attributes?.partner_name}`}
              color={AppStylesV2.content_paragraph}
              textSize="XS"
            />
          </View>
        )}
        <View
          
          style={styles.divider}
        />
        <TextWithViewMore
          title={t('DigitalPro.Descibe.Title')}
          text={description}>
          {offerDetails?.isOffer && renderDescriptionImages()}
        </TextWithViewMore>
      </View>
    );
  };

  const renderMotivatingTag = useCallback(() => {
    const {cashback_type, cashback_value, discount_rate, is_in_stock} =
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
        {!zainVoice?.isZainTopUpTab && (
          <View style={styles.flexRow}>
            <Button
              onPress={onSharePressed}
              skeleton={!sku}
              iconName="mpShareV2"
              iconFill={AppStylesV2.content_action}
              appearance="button_small"
              style={{backgroundColor: 'transparent'}}
            />
            <Button
              disabled={wishlistUpdatePending}
              skeleton={!sku}
              onPress={toggleItemToWishlist}
              iconName={wishlistItem ? 'mpHeartOnV2' : 'mpHeartV2'}
              iconFill={
                wishlistItem
                  ? AppStylesV2.content_negative
                  : AppStylesV2.content_action
              }
              appearance="button_small"
              style={{backgroundColor: 'transparent'}}
            />
          </View>
        )}
      </View>
    );
  }, [
    AppStylesV2,
    extension_attributes,
    onSharePressed,
    sku,
    styles,
    toggleItemToWishlist,
    wishlistItem,
    wishlistUpdatePending,
    zainVoice?.isZainTopUpTab,
  ]);

  return (
    <Card style={[styles.containerStyle, containerStyle]}>
      {renderMotivatingTag()}
      <PageSpace size={8} />
      {renderContent()}
    </Card>
  );
};

export default ProductDetailsCard;
