// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useCallback, useMemo, useState} from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import type {ProductCardProps} from './types';
import style from './styles';
import {
  getPriceToRenderOverCard,
  trimTextToLength,
} from 'src/features/marketplace/digital/util';
import Text from 'src/components/TextV2/TextV2';

const defaultImage = require('src/assets/img/defaultImgOption1.png');
import {useTranslation} from 'react-i18next';
import {AmountCurrency} from 'src/components/AmountCurrency';
import CircleButton from 'src/components/CircleButton';
import {ProductCardSkelton} from './ProductCardSkelton';
import {MarketplaceProductType} from 'src/features/marketplace/api/marketplace.types';
import {tryParseFloat} from 'src/features/marketplace/digital/util';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import MotivatingTagFactory from 'src/features/marketplace/components/MotivatingTagFactory';
import LottieView from 'src/components/LottieView';

export const ProductCard = ({
  cardInfo,
  onCartButtonPressed,
  onPress,
  containerStyles,
  withHeartButton,
  onHeartButtonPressed,
  titleNumberOfLines,
  iconSize,
  iconName = 'Cart',
  productType,
  index,
  isHorizontal = false,
}: ProductCardProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const [circleButtonLoading, setCircleButtonLoading] = useState(false);
  const {
    imageUrl,
    name,
    category,
    price,
    special_price,
    isSkeltonPlaceholder,
    priceLabel,
    sku,
    storeFrontName,
    discount_rate,
    cashback_type,
    cashback_value,
    bestseller_rank,
    inStock,
  } = cardInfo ?? {};
  const [specialPriceLayout, setSpecialPriceLayout] = useState({width: 0});

  const isSellableProduct = useMemo(
    () => productType !== MarketplaceProductType.Configurable,
    [productType]
  );

  const isItemOutOfStock = useMemo(
    () => inStock === false && isSellableProduct,
    [inStock, isSellableProduct]
  );

  const onCircleButtonPress = useCallback(() => {
    if (circleButtonLoading) {
      return;
    }

    if (onCartButtonPressed && sku) {
      setCircleButtonLoading(true);
      onCartButtonPressed(sku)?.finally?.(() => {
        setCircleButtonLoading(false);
      });
      return;
    }
    onPress?.();
  }, [circleButtonLoading, onCartButtonPressed, onPress, sku]);

  const onHeartPressed = () => {
    if (onHeartButtonPressed) {
      onHeartButtonPressed();
      return;
    }
    onPress?.();
  };

  const onCardPressed = () => {
    onPress?.();
  };

  const shouldRenderOldPrice = useMemo(() => {
    return (
      special_price &&
      tryParseFloat(special_price)?.toFixed(2) !==
        tryParseFloat(price)?.toFixed(2)
    );
  }, [special_price, price]);

  const renderMotivatingTag = useCallback(() => {
    if (!productType) {
      return null;
    }
    return (
      <View style={styles.tagHolder}>
        <MotivatingTagFactory
          productType={productType}
          size="small"
          tagPayload={{
            discount_rate,
            cashback_type,
            cashback_value,
            bestseller_rank,
            is_in_stock: inStock,
          }}
        />
      </View>
    );
  }, [
    bestseller_rank,
    cashback_type,
    cashback_value,
    discount_rate,
    productType,
    styles.tagHolder,
    inStock,
  ]);

  const checkAndRenderPrice = useCallback(() => {
    if (!isSellableProduct) {
      return null;
    }
    const priceToRender = getPriceToRenderOverCard(
      special_price ?? price ?? null
    );
    if (!priceToRender) {
      return null;
    }

    return (
      <View
        {...getTestId('View.7d088433-cc12-4191-9270-08217abaf62c.' + index)}
        style={styles.priceWrapper}>
        <View
          {...getTestId('View.23ad9549-e79e-4dd3-ae3a-4d8c3cea61aa.' + index)}
          style={styles.flexRow}>
          <Text
            {...getTestId('Text.cf5ebe9c-72d5-46af-9edf-a41b70fe534c.' + index)}
            size="18"
            color={AppStylesV2.content_inverted}
            weight="bold">
            {priceToRender}
          </Text>
          <Text
            {...getTestId('Text.be7ec0e7-3733-49aa-8de5-f0aac1f4406a.' + index)}
            size="12"
            color={AppStylesV2.content_inverted}>
            {t('general.sar')}
          </Text>
        </View>

        <Text
          {...getTestId('Text.9dfa7361-a182-4d42-815b-7bac9daf4bd2. ' + index)}
          color={AppStylesV2.content_inverted}
          size="8">
          {storeFrontName}
        </Text>
      </View>
    );
  }, [
    isSellableProduct,
    price,
    special_price,
    storeFrontName,
    AppStylesV2,
    styles,
  ]);

  const checkAndRenderBottomCircularButton = useCallback(() => {
    if (!iconName) {
      return null;
    }

    if (circleButtonLoading) {
      return (
        <View style={styles.bottomButtonHolder}>
          <LottieView name="AddToCartLoader" style={styles.lottieLoader} />
        </View>
      );
    }

    return (
      <View style={styles.bottomButtonHolder}>
        <CircleButton
          {...getTestId(
            'CircleButton.3266fa4a-be14-48fc-8d12-031bb303fba9.' + index
          )}
          label=""
          size={28}
          iconSize={iconSize ?? 18}
          icon={iconName}
          action={onCircleButtonPress}
          iconViewStyles={[
            styles.bottomIconStyles,
            isItemOutOfStock && styles.greyedOut,
          ]}
          disabled={isItemOutOfStock}
          index={index}
          iconFill={AppStylesV2.content_inverted}
        />
      </View>
    );
  }, [
    iconName,
    iconSize,
    index,
    circleButtonLoading,
    isItemOutOfStock,
    onCircleButtonPress,
    styles,
  ]);

  const onSpecialPriceLayout = (event: any) => {
    const {layout} = event?.nativeEvent;
    setSpecialPriceLayout(layout);
  };

  if (isSkeltonPlaceholder) {
    return (
      <ProductCardSkelton
        {...getTestId(
          'ProductCardSkelton.62a748c5-a142-4258-b45e-927be0c3284d.' + index
        )}
        containerStyles={containerStyles}
      />
    );
  }

  return (
    <TouchableOpacity
      {...getTestId(
        'TouchableOpacity.9378f6b3-a294-4126-9ae9-137f2bfe09cd.' + index
      )}
      style={[styles.button, containerStyles]}
      onPress={onCardPressed}>
      <View
        {...getTestId('View.6f7c2762-b234-4b50-bf47-4366a5d88abd.' + index)}
        style={styles.container}>
        <View
          {...getTestId('View.e956f539-fa60-414c-8d0e-746c73dc4ed1.' + index)}
          style={[
            styles.imageWrapper,
            isItemOutOfStock && styles.reducedOpacity,
            isHorizontal && styles.imageWrapperHorizontal,
          ]}>
          <Image
            {...getTestId(
              'Image.77453730-66f2-4e36-9ddd-6cde7ad47d37.' + index
            )}
            source={imageUrl ? {uri: imageUrl} : defaultImage}
            style={styles.image}
            resizeMode="cover"
          />
          {checkAndRenderPrice()}
          {withHeartButton && (
            <View
              {...getTestId(
                'View.5a5abef0-2a62-4337-a5ab-d784a35b54a0.' + index
              )}
              style={styles.heartButtonContainer}>
              <CircleButton
                {...getTestId(
                  'CircleButton.69fab346-ace2-4ece-a99e-32a199f2da00.' + index
                )}
                label=""
                size={18}
                iconSize={10}
                icon="WishList"
                iconViewStyles={styles.heartIcon}
                action={onHeartPressed}
                index={index}
              />
            </View>
          )}
          {renderMotivatingTag()}
        </View>
        <View
          {...getTestId('View.d4b83b32-046e-45b9-a698-90b2eaf11b63.' + index)}
          style={[
            styles.nameWrapper,
            isItemOutOfStock && styles.reducedOpacity,
          ]}>
          <Text
            {...getTestId('Text.96911dd1-9592-469b-9f37-1c0b29b109db.' + index)}
            size="14"
            numberOfLines={titleNumberOfLines}
            style={styles.mainText}>
            {trimTextToLength(name ?? '')}
          </Text>
          <Text
            {...getTestId('Text.13e4f55e-b6fe-4850-86fc-b07f2447fadb.' + index)}
            size="12"
            weight="light"
            color={AppStylesV2.content_paragraph}
            style={styles.subText}>
            {trimTextToLength(category ?? '')}
          </Text>
        </View>
        <View
          {...getTestId('View.3e1c3998-2231-4cdd-85cf-d430b5ed9915.' + index)}
          style={[
            styles.priceAndActionContainer,
            isItemOutOfStock && styles.reducedOpacity,
          ]}>
          <View
            {...getTestId('View.5f511228-e2d0-48d1-8d57-85f286bb08e2.' + index)}
            style={styles.productPrices}>
            {!!priceLabel ? (
              <Text
                {...getTestId(
                  'Text.13e118b6-565e-4bec-8c18-b228ca661911.' + index
                )}
                size="10"
                weight="light"
                color={AppStylesV2.content_paragraph}
                style={styles.subText}>
                {priceLabel}
              </Text>
            ):
            null
            }
            <View style={styles.alignStart}>
              <AmountCurrency
                {...getTestId(
                  'AmountCurrency.c9afa79b-fb72-45e8-9dd0-4598f6f53584' + index
                )}
                amount={special_price ?? price ?? ''}
                currency={t('digitalMarketplace.sar')}
                amountSize={16}
                currencySize={14}
                currencyLabelStyle={styles.smallSpace}
                amountColor={AppStylesV2.content_body}
                currencyColor={AppStylesV2.content_body}
              />
            </View>
            {shouldRenderOldPrice ? (
              <View style={styles.alignStart}>
                <View
                  style={[
                    styles.strickThrough,
                    {width: specialPriceLayout?.width ?? 0},
                  ]}
                />

                <View onLayout={onSpecialPriceLayout}>
                  <AmountCurrency
                    {...getTestId(
                      'AmountCurrency.231708db-bed8-4bd0-bd38-65328b8ffabf' +
                        index
                    )}
                    amount={price ?? ''}
                    currency={t('digitalMarketplace.sar')}
                    amountSize={12}
                    currencySize={12}
                    currencyLabelStyle={styles.smallSpace}
                    amountColor={AppStylesV2.neutrals_500}
                    currencyColor={AppStylesV2.neutrals_500}
                  />
                </View>
              </View>
            ):
            null
            }
          </View>
          {checkAndRenderBottomCircularButton()}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;
