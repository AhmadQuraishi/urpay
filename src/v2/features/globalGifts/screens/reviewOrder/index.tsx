import React, { useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Card from 'src/v2/components/atoms/card';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import Image from 'src/v2/components/atoms/media/image';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Flag from 'src/v2/components/molecules/flag';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import useController from './controller';
import styles from './styles';

const ReviewOrder: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const {
    product,
    country,
    receiverName,
    shippingAddressLabel,
    maskedMobileNumber,
    giftMessage,
    productsAmount,
    shippingFees,
    externalFees,
    totalAmount,
    currency,
    editShippingAddress,
    editGiftMessage,
    onNext,
    insufficientBalanceModalRef,
  } = useController();

  const headerProps = useMemo(
    () => ({
      closeIndicator: 'BOTH' as const,
      headerLabel: { key: 'neopGlobalGifts.RevOrder.Header' },
    }),
    []
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'General.Next' },
        onPress: onNext,
      },
    }),
    [onNext]
  );

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
      <Card style={viewStyle.productCard}>
        <View style={viewStyle.productImageWrapper}>
          <Image
            name={product?.imageUrl}
            style={viewStyle.productImage}
            resizeMode="cover"
          />
        </View>
        <View style={viewStyle.productInfo}>
          <View style={viewStyle.productTexts}>
            <Text
              label={product?.titleLabel ?? ''}
              textSize="M"
              weight="medium"
              numberOfLines={1}
              color={AppStylesV2.content_body}
            />
            <Text
              label={product?.categoryLabel ?? ''}
              textSize="XS"
              color={AppStylesV2.content_paragraph}
               numberOfLines={1}
            />
          </View>
          <AmountLabel
            amount={productsAmount}
            currency={currency}
            amountSize="XL"
            currencySize="M"
            decimalSize="M"
          />
        </View>
      </Card>

      <Card style={viewStyle.sectionCard}>
        <View style={viewStyle.sectionHeaderRow}>
          <Text
            label={{ key: 'neopGlobalGifts.RevOrder.Section1' }}
            textSize="M"
            weight="medium"
            color={AppStylesV2.content_body}
            style={viewStyle.sectionTitle}
          />
          <Button
 
            appearance="button_small"
             type="text_action"
            iconName="Edit"
            onPress={editShippingAddress}
          />
        </View>
        <View style={viewStyle.receiverRow}>
          <Flag countryIsoCode={country?.code ?? ''} type="flat" size={36} />
          <View style={viewStyle.receiverInfo}>
            <Text
              label={receiverName}
              textSize="S"
              weight="medium"
              color={AppStylesV2.content_body}
            />
            <Text
              label={`${shippingAddressLabel} • ${maskedMobileNumber}`}
              textSize="XS"
              color={AppStylesV2.content_paragraph}
            />
          </View>
        </View>
      </Card>

      {!!giftMessage && (
        <Card style={viewStyle.sectionCard}>
          <View style={viewStyle.sectionHeaderRow}>
            <Text
              label={{ key: 'neopGlobalGifts.RevOrder.Section2' }}
              textSize="M"
              weight="medium"
              color={AppStylesV2.content_body}
              style={viewStyle.sectionTitle}
            />
            <Button
          
              appearance="button_small"
              type="text_action"
              iconName="Edit"
              onPress={editGiftMessage}
            />
          </View>
          <Text
            label={giftMessage}
            textSize="S"
            color={AppStylesV2.content_paragraph}
            numberOfLines={1}
          />
        </Card>
      )}

      <Card style={viewStyle.amountCard}>
        <View style={viewStyle.amountTitleRow}>
          <Text
            label={{ key: 'neopGlobalGifts.RevOrder.Section3' }}
            textSize="M"
            weight="medium"
            color={AppStylesV2.content_body}
          />
        </View>
        <View style={viewStyle.amountRows}>
          <View style={viewStyle.summaryRow}>
            <Text
              label={{ key: 'neopGlobalGifts.RevOrder.Label1' }}
              textSize="S"
              color={AppStylesV2.content_paragraph}
            />
            <AmountLabel
              amount={productsAmount}
              currency={currency}
              amountSize="M"
              currencySize="S"
              decimalSize="XS"
            />
          </View>
          <View style={viewStyle.summaryRow}>
            <Text
              label={{ key: 'neopGlobalGifts.RevOrder.Label2' }}
              textSize="S"
              color={AppStylesV2.content_paragraph}
            />
            <AmountLabel
              amount={shippingFees}
              currency={currency}
              amountSize="M"
              currencySize="S"
              decimalSize="XS"
            />
          </View>
          {externalFees > 0 && (
            <View style={viewStyle.summaryRow}>
              <Text
                label={{ key: 'Transactions.Fees' }}
                textSize="S"
                color={AppStylesV2.content_paragraph}
              />
              <AmountLabel
                amount={externalFees}
                currency={currency}
                amountSize="M"
                currencySize="S"
                decimalSize="XS"
              />
            </View>
          )}
          <View style={viewStyle.divider} />
          <View style={viewStyle.summaryRow}>
            <Text
              label={{ key: 'neopGlobalGifts.RevOrder.Label3' }}
              textSize="S"
              color={AppStylesV2.content_paragraph}
            />
            <AmountLabel
              amount={totalAmount}
              currency={currency}
              amountSize="XL"
              currencySize="M"
              decimalSize="M"
              textColor={AppStylesV2.primary}
            />
          </View>
        </View>
      </Card>
      <InsufficientBalanceModal ref={insufficientBalanceModalRef} />
    </ScreenWithScroll>
  );
};

export default React.memo(ReviewOrder);
