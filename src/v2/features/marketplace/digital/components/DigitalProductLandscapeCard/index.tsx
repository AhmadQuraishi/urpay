import * as React from 'react';
import {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import Text from 'src/v2/components/atoms/text';
import style from './styles';
import type {DigitalProductLandscapeCardProps} from './types';
import MarketPlaceCartItemQuantityButton from 'src/v2/features/marketplace/components/MarketPlaceCartItemQuantityButton';
import {checkPricesAreEqual} from 'src/v2/features/marketplace/digital/util';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Card from 'src/v2/components/atoms/card';
import View from 'src/v2/components/atoms/view';
import Image from 'src/v2/components/atoms/media/image';

const defaultImage = 'defaultImgOption1';

const DigitalProductLandscapeCard = ({
  product,
  onItemQuantityChanged,
  withQuantityButtons,
  theme = 'blue',
  nameNumberOfLines = 2,
  withCategory,
  withQty = false,
  imageWrapperStyles,
  isQuantityUpdating = false,
}: DigitalProductLandscapeCardProps) => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  const {t} = useTranslation();
  const {image_url, name, price, original_price, category} = product ?? {};

  const {contentContainer, textColor} = useMemo(() => {
    switch (theme) {
      case 'blue':
        return {
          contentContainer: styles.blueThemeBG,
          textColor: AppStylesV2.content_inverted,
          oldPriceTextColor: AppStylesV2.content_inverted,
        };
      case 'default':
      default:
        return {
          contentContainer: styles.defaultThemeBG,
          textColor: AppStylesV2.content_heading,
          oldPriceTextColor: AppStylesV2.content_paragraph,
        };
    }
  }, [AppStylesV2]);

  const shouldDisplayQtyBadge = useMemo(
    () => withQty && product?.qty && product.qty > 1,
    [product.qty, withQty]
  );

  return (
    <Card style={[styles.contentContainer, contentContainer]}>
      <View
        style={[image_url ? {} : styles.imageBackground, imageWrapperStyles]}>
        <Image
          style={styles.image}
          name={image_url ? image_url : defaultImage}
          sourceType="image"
          resizeMode="cover"
        />
      </View>
      <View
        style={[
          styles.rightContent,
          nameNumberOfLines === 2 ? styles.rightContentWith2Lines : {},
        ]}>
        <View>
          <View style={shouldDisplayQtyBadge && styles.containedWidth}>
            <Text
              numberOfLines={nameNumberOfLines}
              textSize="M"
              color={textColor}
              label={name}
            />
            {category && withCategory && (
              <Text
                numberOfLines={1}
                textSize="XS"
                color={AppStylesV2.content_paragraph}
                style={styles.categoryName}
                label={category}
              />
            )}
          </View>
          {shouldDisplayQtyBadge && (
            <View style={styles.qtyWrapper}>
              <Text style={styles.qtyText} label={String(product.qty)} />
            </View>
          )}
        </View>
        <View style={styles.flexRow}>
          <View>
            <AmountLabel
              amount={price}
              currencySize="XL"
              amountSize="XL"
              decimalSize="L"
              containerStyle={styles.priceAmountCompact}
            />
            {original_price && !checkPricesAreEqual(price, original_price) ? (
              <AmountLabel
                amount={original_price}
                currencySize="XL"
                amountSize="XL"
                decimalSize="L"
                containerStyle={styles.priceAmountCompact}
              />
            ) : (
              <View style={styles.originalPriceSpacer} />
            )}
          </View>
          {withQuantityButtons ? (
            <MarketPlaceCartItemQuantityButton
              product={product}
              onItemQuantityChanged={onItemQuantityChanged}
              isUpdating={isQuantityUpdating}
            />
          ) : (
            <View />
          )}
        </View>
      </View>
    </Card>
  );
};

export default DigitalProductLandscapeCard;
