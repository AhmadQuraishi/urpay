import type {ProductTitleWithControlsProps} from './types';

import * as React from 'react';
import {useCallback, useMemo, useState} from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import MotivatingTagFactory from 'src/v2/features/marketplace/components/MotivatingTagFactory';
import {
  MarketplaceProductType,
  type DMPWishlistItem,
  DigitalProductCustomAttribute,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {useSelector} from 'react-redux';
import {toggleWishlistItem} from 'src/v2/features/marketplace/digital/util/wishlistUtil';
import {
  calculateDiscount,
  getDigitalProductAttribute,
} from 'src/v2/features/marketplace/digital/util';
import ColorSelector from 'src/v2/features/marketplace/components/ColorSelector';
import {useTranslation} from 'react-i18next';
import {AmountCurrency} from 'src/components/AmountCurrency';
import IconsV2 from 'src/components/IconsV2';
import Quantity from 'src/v2/features/marketplace/components/quantity';

const ProductTitleWithControls = ({
  productDetails,
  addQuantity,
  quantity,

  colorsOptions,
  selectedOptions,
  onColorSelected,
  onSharePressed,
}: ProductTitleWithControlsProps): React.Node => {
  const {t} = useTranslation();
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const [wishlistUpdatePending, setWishlistUpdatePending] = useState(false);

  const {name, extension_attributes, sku, price} = productDetails ?? {};

  const wishlistItem: DMPWishlistItem | null =
    useSelector((state) => state?.DMPWishlist?.wishlistItems?.[sku]) ?? null;

  const {
    is_in_stock,
    cashback_type,
    cashback_value,
    discount_rate,
    partner_name,
  } = extension_attributes ?? {};

  const availableColors = useMemo(
    () => colorsOptions?.values?.map?.((colorOption) => colorOption.label),
    [colorsOptions]
  );

  const selectedColorIndex = useMemo(() => {
    if (selectedOptions && colorsOptions) {
      const selectedColorValueIndex =
        selectedOptions[colorsOptions.attribute_id] ?? '';
      const selectedColor = colorsOptions.values?.find(
        (color) =>
          color.value_index.toString() === selectedColorValueIndex.toString()
      );
      return availableColors?.findIndex(
        (color: string) => color === selectedColor?.label
      );
    }
  }, [availableColors, colorsOptions, selectedOptions]);
  const categoryName = useMemo(() => {
    return (
      extension_attributes?.product_categories?.[0] ??
      getDigitalProductAttribute(
        productDetails ?? null,
        DigitalProductCustomAttribute.Categories,
        'label'
      ) ??
      null
    );
  }, [extension_attributes?.product_categories, productDetails]);

  const {specialPrice} = useMemo(() => {
    if (productDetails) {
      const productDiscount = calculateDiscount(productDetails);
      return {
        ...productDiscount,
      };
    }
    return {
      price: 0,
      discount: undefined,
      discountPercentage: undefined,
      specialPrice: undefined,
    };
  }, [productDetails]);

  const productHasSpecialPrice = useMemo(
    () => Boolean(specialPrice && specialPrice !== price),
    [specialPrice, price]
  );

  const onWishlistButtonPressed = async () => {
    if (wishlistUpdatePending) {
      return;
    }
    try {
      setWishlistUpdatePending(true);
      await toggleWishlistItem({
        ...productDetails,
        is_in_stock: is_in_stock,
      });
    } finally {
      setWishlistUpdatePending(false);
    }
  };

  const onSelectColor = useCallback(
    (index: number) => {
      const selectedColor = colorsOptions?.values?.find(
        (color) => color.label === availableColors?.[index]
      );

      if (selectedColor) {
        onColorSelected(selectedColor);
      }
    },
    [availableColors, colorsOptions?.values, onColorSelected]
  );

  return (
    <View style={[styles.container]}>
      <View style={[styles.flexRow, styles.alignCenter, styles.colGap10]}>
        <View
          style={[
            styles.flexRow,
            styles.flexFill,
            styles.alignCenter,
            styles.colGap10,
          ]}>
          {categoryName ? (
            <Text
              size="12"
              weight="regular"
              color={AppStylesV2.content_paragraph}
              // style={styles.categoryName}
              numberOfLines={1}>
              {categoryName}
            </Text>
          ) : null}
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
        <View style={[styles.flexRow, styles.colGap10]}>
          <TouchableOpacity style={styles.iconWrapper} onPress={onSharePressed}>
            <IconsV2
              name="Share-Bold"
              stroke={AppStylesV2.content_action}
              fill={AppStylesV2.content_action}
              width={15}
              height={15}
            />
          </TouchableOpacity>
          <TouchableOpacity
            disabled={wishlistUpdatePending}
            style={styles.iconWrapper}
            onPress={onWishlistButtonPressed}>
            <IconsV2
              name={'HeartV2'}
              stroke={AppStylesV2.content_action}
              fill={wishlistItem ? AppStylesV2.content_action : 'transparent'}
              width={15}
              height={15}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={[styles.flexFill, styles.mt6]}>
        <Text size="18" color={AppStylesV2.content_body} numberOfLines={2}>
          {name}
        </Text>
      </View>
      <Text
        size="12"
        style={styles.distributedBy}
        weight="regular"
        color={
          AppStylesV2.content_paragraph
        }>{`${t('DigitalPro.Tech.Label5', 'Distributed by')}: ${partner_name}`}</Text>
      {availableColors && (
        <View style={[styles.flexFill, styles.mt20]}>
          <ColorSelector
            title={t('UrpayStore.Tech.Label5')}
            data={availableColors}
            selectedIndex={selectedColorIndex ?? -1}
            onSelectColor={onSelectColor}
            colorsContainerStyles={
              is_in_stock === false ? styles.reducedOpacity : {}
            }
          />
        </View>
      )}
      <View
        style={[
          styles.flexRow,
          styles.flexFill,
          styles.spaceBetween,
          styles.alignStart,
          styles.mt20,
        ]}>
        <View style={is_in_stock === false && styles.reducedOpacity}>
          <AmountCurrency
            index={0}
            amount={productHasSpecialPrice ? (specialPrice ?? 0) : (price ?? 0)}
            currency={t('digitalMarketplace.sar')}
            amountSize={22}
            currencySize={16}
            amountStyle={styles.amountStyles}
            currencyColor={AppStylesV2.content_body}
            amountColor={AppStylesV2.content_body}
          />
          {productHasSpecialPrice && price && (
            <Text
              size="16"
              color={AppStylesV2.content_paragraph}
              style={styles.oldPriceStyles}>
              {price?.toFixed?.(2)}
            </Text>
          )}
        </View>
        <View pointerEvents={is_in_stock ? 'auto' : 'none'}>
          <Quantity
            leftBtnIcon=""
            showMinusIconOnly
            showLeftBtn={false}
            qty={quantity ?? 0}
            incrementItem={addQuantity?.bind(null, 1)}
            decrementItem={addQuantity?.bind(null, -1)}
            textSize={'XL'}
            plusIconName={
              is_in_stock === false
                ? 'DisabledPlusSign'
                : 'ProductDetailsPlusSign'
            }
            minusIconName="ProductDetailsMinusSign"
            iconSize={34}
            circleViewStyle={styles.circleViewStyles}
            circleViewMinusStyle={styles.circleViewMinusStyles}
            style={[
              styles.qtyHolder,
              is_in_stock === false && styles.qtyHolderOutOfStock,
            ]}
          />
        </View>
      </View>
    </View>
  );
};

export default ProductTitleWithControls;
