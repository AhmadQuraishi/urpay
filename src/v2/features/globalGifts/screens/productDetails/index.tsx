import React, {useCallback, useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CarouselWithIndicator from 'src/v2/features/marketplace/components/carouselWithIndicator';
import Card from 'src/v2/components/atoms/card';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Icon from 'src/v2/components/atoms/media/icon';
import Image from 'src/v2/components/atoms/media/image';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Avatar from 'src/v2/components/atoms/avatar';
import DetailsSkeleton from 'src/v2/features/globalGifts/components/DetailsSkeleton';
import useController from './controller';
import styles from './styles';

const ProductDetails: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {
    productDetails,
    isLoading,
    isDescriptionExpanded,
    onSnapToImage,
    toggleDescription,
    onBuyNow,
  } = useController();

  const imageSize = useMemo(
    () => Util.Functions.GetDeviceDimensions().width - AppStylesV2.page_padding * 2,
    [AppStylesV2.page_padding]
  );

  const imageHeight = useMemo(() => getScreenHight() * 0.28, []);

  const renderImage = useCallback(
    ({item}: {item: string}) => (
      <Image
        name={item}
        style={viewStyle.imageWrapper}
        resizeMode="contain"
      />
    ),
    [viewStyle.imageWrapper]
  );

  const headerProps = useMemo(
    () => ({
      closeIndicator: 'POP' as const,
      headerLabel: productDetails.titleLabel,
    }),
    [productDetails.titleLabel]
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'BuyNow.Button'},
        onPress: onBuyNow,
        disabled: isLoading,
      },
      children: (
        <View style={viewStyle.footerTotalRow}>
          <View style={viewStyle.footerTotalContent}>
            <Text
              label={{key: 'neopGlobalGifts.Price.Title'}}
              color={AppStylesV2.content_paragraph}
              // lineHeight={18}
              textSize="M"
            />
            <AmountLabel
              amount={productDetails.amount}
              currency={productDetails.currency}
              amountSize="XL"
              currencySize="L"
              decimalSize="S"
            />
            {!!productDetails.originalAmount && (
              <Text
                label={`${productDetails.originalAmount} ${productDetails.currency}`}
                textSize="XS"
                color={AppStylesV2.content_paragraph}
                style={viewStyle.originalPrice}
              />
            )}
          </View>
        </View>
      ),
    }),
    [
      onBuyNow,
      isLoading,
      productDetails.amount,
      productDetails.currency,
      productDetails.originalAmount,
      viewStyle.footerTotalRow,
      viewStyle.originalPrice,
      viewStyle.footerTotalContent,
      AppStylesV2.content_paragraph,
    ]
  );

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
      {isLoading ? (
        <DetailsSkeleton withImage cardsCount={3} />
      ) : (
        <>
      <View style={viewStyle.imageContainer}>
        <CarouselWithIndicator
          data={productDetails.images}
          renderItem={renderImage}
          itemWidth={imageSize}
          itemHeight={imageHeight}
          withPagination
          isCenter
          onSnapToItem={onSnapToImage}
        />
      </View>

      <Card style={viewStyle.infoCard}>
        <Text
          label={productDetails.titleLabel}
          textSize="L"
          weight="medium"
          lineHeight={24}
          color={AppStylesV2.content_heading}
        />
        <View style={viewStyle.divider} />
        <View style={viewStyle.descriptionBlock}>
          <TouchableOpacity
         
            style={viewStyle.sectionRow}
            onPress={toggleDescription}>
            <Text
              label={{key: 'neopGlobalGifts.ProductDets.Section1'}}
              textSize="M"
              weight="medium"
              lineHeight={18}
              color={AppStylesV2.content_heading}
              style={viewStyle.sectionTitle}
            />
            <View style={isDescriptionExpanded ? viewStyle.chevronExpanded : undefined}>
              <Icon
                name="mpArrowDownV2"
                fill={AppStylesV2.content_heading}
                width={20}
                height={20}
              />
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={toggleDescription}>
            <Text
              key={isDescriptionExpanded ? 'expanded' : 'collapsed'}
              label={productDetails.descriptionLabel}
              textSize="S"
              lineHeight={16}
              numberOfLines={isDescriptionExpanded ? 0 : 2}
              color={AppStylesV2.content_paragraph}
            />
          </TouchableOpacity>
        </View>
      </Card>

      <Card style={viewStyle.shippingCard}>
        <Text
          label={productDetails.shippingLabel}
          textSize="M"
          weight="medium"
          lineHeight={20}
          color={AppStylesV2.content_heading}
        />
        <View style={viewStyle.shippingRow}>
          <Avatar iconName="mpBoxV2" size="small" />
          <View style={viewStyle.shippingTexts}>
            <Text
              label={{key: 'neopGlobalGifts.ProductDets.Section2'}}
              textSize="S"
              weight="medium"
              lineHeight={16}
              color={AppStylesV2.content_heading}
            />
            {/* <Text
              label={{key: 'GlobalGifts.ProductDetails.ShippingInfo'}}
              textSize="XS"
              lineHeight={14}
              color={AppStylesV2.content_paragraph}
            /> */}
          </View>
          {productDetails.shipping !== undefined && (
            <AmountLabel
              amount={productDetails.shipping}
              currency={productDetails.currency}
              amountSize="M"
              currencySize="S"
              decimalSize="XS"
            />
          )}
        </View>
      </Card>
        </>
      )}
    </ScreenWithScroll>
  );
};

export default React.memo(ProductDetails);
