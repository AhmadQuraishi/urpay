import * as React from 'react';
import {useCallback, useMemo, useState} from 'react';
import {View, Platform} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import type {ProductCardProps} from './types';
import style from './styles';
import API from 'urpay/api';
const defaultImage = 'defaultImgOption1';
import {useTranslation} from 'react-i18next';
import {ProductCardSkelton} from './ProductCardSkelton';
import {
  DMPWishlistItem,
  MarketplaceProductType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {tryParseFloat} from 'src/v2/features/marketplace/digital/util';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import MotivatingTagFactory from 'src/v2/features/marketplace/components/MotivatingTagFactory';
import Avatar from 'src/v2/components/atoms/avatar';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {
  addOrIncrementItemQuantity,
  getCart,
} from 'src/v2/features/marketplace/digital/util/cartUtil';
import {
  getWishlistItems,
  toggleWishlistItem,
} from 'src/v2/features/marketplace/digital/util/wishlistUtil';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import Button from 'src/v2/components/atoms/button';
import {analytics} from 'src/analytics';
import Image from 'src/v2/components/atoms/media/image';
// import IconButton from 'src/v2/components/molecules/iconButton';

const ProductCard = ({
  cardInfo,
  onPress,
  containerStyles,
  withHeartButton = true,
  iconSize,
  iconName = 'mpCartPlusV2',
  productType,
  index,
  onCartButtonPressed,
  onHeartButtonPressed,
}: ProductCardProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const styles = useStyle(style);
  const [isCartPlusLoading, setIsCartPlusLoading] = useState(false);
  const dispatch = useDispatch();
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
    discount_rate = '30',
    cashback_type,
    cashback_value,
    bestseller_rank = 1,
    bestseller_text = '#1 in App Store',
    inStock,
  } = cardInfo ?? {};
  const [specialPriceLayout, setSpecialPriceLayout] = useState({width: 0});
  const wishlistItem: DMPWishlistItem | null =
    useSelector(
      (state: any) => state?.DMPWishlist?.wishlistItems?.[sku ?? '']
    ) ?? null;
  const isSellableProduct = useMemo(
    () => productType !== MarketplaceProductType.Configurable,
    [productType]
  );

  const isItemOutOfStock = useMemo(
    () => inStock === false && isSellableProduct,
    [inStock, isSellableProduct]
  );

  const onCartPlusButtonPressed = useCallback(async () => {
    analytics.onButtonPress(`AddToCart.${sku}`);
    try {
      if (onCartButtonPressed) {
        onCartButtonPressed(sku);
        return;
      }
      setIsCartPlusLoading(true);
      await addOrIncrementItemQuantity(sku);
      await getCart().catch();
    } finally {
      setIsCartPlusLoading(false);
    }
  }, [getCart, sku, onCartButtonPressed]);

  const onHeartPressed = React.useCallback(async () => {
    analytics.onButtonPress(`Wishlist.${sku}`);
    try {
      await toggleWishlistItem(cardInfo ?? {sku});
      // onHeartButtonPressed?.();
      getWishlistItems(undefined, true, undefined);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
    }
  }, [sku, cardInfo, onHeartButtonPressed, dispatch]);
  const onCardPressed = () => {
    analytics.onButtonPress(`Product.${sku}`);
    onPress?.();
  };

  const shouldRenderOldPrice = useMemo(() => {
    return (
      !!special_price &&
      (tryParseFloat(special_price) ?? 0) < (tryParseFloat(price) ?? 0)
    );
  }, [special_price, price]);

  const renderMotivatingTag = useCallback(() => {
    return (
      <MotivatingTagFactory
        productType={MarketplaceProductType.Configurable}
        size="small"
        tagPayload={{
          discount_rate,
          cashback_type,
          cashback_value,
          bestseller_rank,
          bestseller_text,
          is_in_stock: inStock,
        }}
      />
    );
  }, [
    bestseller_rank,
    bestseller_text,
    cashback_type,
    cashback_value,
    discount_rate,
    inStock,
  ]);

  const discountPercentage = useMemo(() => {
    const original = tryParseFloat(price) ?? 0;
    const special = tryParseFloat(special_price) ?? 0;
    if (original <= 0 || special <= 0 || special >= original) {
      return 0;
    }
    return Math.round(((original - special) / original) * 100);
  }, [price, special_price]);

  const renderDiscountPercentage = useCallback(() => {
    if (!shouldRenderOldPrice || !discountPercentage) {
      return null;
    }
    return (
      <View style={styles.discountPercentageContainer}>
        <Text
          label={`${discountPercentage}%`}
          textSize="XS"
          color={AppStylesV2.content_positive}
          style={styles.discountPercentage}
        />
      </View>
    );
  }, [shouldRenderOldPrice, discountPercentage, AppStylesV2, styles]);

  const checkAndRenderBottomCircularButton = useCallback(() => {
    return (
      <View style={styles.bottomButtonHolder}>
        {isCartPlusLoading ? (
          <Image
            name={'AddToCartLoader'}
            sourceType="json"
            style={styles.lottieLoader}
            resizeMode="cover"
          />
        ) : (
          <Avatar
            iconName={'mpCartPlusV2'}
            size={'small'}
            style={[
              styles.cartPlusIcon,
              Platform.OS === 'android' && styles.bottomButtonHolderAndroid,
            ]}
            disabled={isItemOutOfStock}
            backgroundColor={AppStylesV2.background_light}
            fill={AppStylesV2.content_heading}
            onPress={onCartPlusButtonPressed}
          />
        )}
      </View>
    );
  }, [
    iconName,
    iconSize,
    index,
    isCartPlusLoading,
    isItemOutOfStock,
    onCartPlusButtonPressed,
    styles,
  ]);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const onSpecialPriceLayout = (event: any) => {
    const {layout} = event?.nativeEvent;
    setSpecialPriceLayout(layout);
  };

  if (isSkeltonPlaceholder) {
    return <ProductCardSkelton containerStyles={containerStyles} />;
  }

  return (
    <TouchableOpacity
      style={[styles.button, containerStyles]}
      onPress={onCardPressed}>
      <View style={styles.container}>
        <View
          style={[
            styles.imageWrapper,
            // isItemOutOfStock && styles.reducedOpacity,
          ]}>
          <Image
            name={imageUrl ? imageUrl : defaultImage}
            sourceType="image"
            style={styles.image}
            resizeMode={'cover'}
          />

          <View style={styles.topButtonContainer}>
            {/* </View> */}
            {withHeartButton && (
              <Button
                iconName={wishlistItem ? 'mpHeartOnV2' : 'mpHeartV2'}
                onPress={onHeartPressed}
                iconFill={
                  wishlistItem
                    ? AppStylesV2.content_negative
                    : AppStylesV2.content_heading
                }
                iconSize={16}
                style={styles.heartIcon}
                appearance="button_small"
              />
            )}
          </View>
        </View>
        {checkAndRenderBottomCircularButton()}
        <View
          style={[
            styles.nameWrapper,
            // isItemOutOfStock && styles.reducedOpacity,
          ]}>
       
          <Text
            label={name}
            textSize="S"
            weight="bold"
            numberOfLines={2}
            style={styles.mainText}
          />
          <Text
            label={category}
            textSize="XS"
            weight="light"
            color={AppStylesV2.content_paragraph}
            style={styles.subText}
          />
          <PageSpace size={8} />
          <View style={styles.productPrices}>
            <Text
              label={{key: priceLabel ?? 'neopStore.Vouchers.Label1'}}
              textSize="XXS"
              weight="light"
              color={AppStylesV2.content_paragraph}
              style={styles.startingFromText}
            />
            <View style={styles.priceRow}>
              <AmountLabel
                amount={Number(special_price ?? price ?? '0')}
                amountSize={'S'}
                currencySize={'S'}
                decimalSize={'S'}
                showDecimal={false}
                textColor={AppStylesV2.content_body}
              />

              {!!shouldRenderOldPrice && (
                <View style={styles.strikethroughView}>
                  <AmountLabel
                    amount={Number(price)}
                    currency={''}
                    amountSize={'XS'}
                    currencySize={'XS'}
                    decimalSize={'XS'}
                    showDecimal={false}
                    textColor={AppStylesV2.content_paragraph}
                  />

                  <View
                    style={[
                      styles.strikethroughLine,
                      Platform.OS === 'android' &&
                        styles.strikethroughLineAndroid,
                    ]}
                  />
                </View>
              )}
              {renderDiscountPercentage()}
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(ProductCard);
