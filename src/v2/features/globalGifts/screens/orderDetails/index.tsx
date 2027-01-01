import React, {useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import Card from 'src/v2/components/atoms/card';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import Image from 'src/v2/components/atoms/media/image';
import Icon from 'src/v2/components/atoms/media/icon';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import ProgressBar from 'src/v2/components/atoms/progressBar';
import DetailsSkeleton from 'src/v2/features/globalGifts/components/DetailsSkeleton';
import useController, {GIFT_TRACKING_DOTS} from './controller';
import styles from './styles';

const OrderDetails: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {
    isLoading,
    isGiftTrackingExpanded,
    toggleGiftTracking,
    trackingUpdatedAt,
    giftTrackingProgress,
    giftTrackingStatusLabel,
    giftTrackingTheme,
    product,
    receiver,
    receiverName,
    orderId,
    orderDate,
    productsAmount,
    shippingFees,
    externalFees,
    totalAmount,
    currency,
    onShare,
  } = useController();

  const statusColor = AppStylesV2[giftTrackingTheme.textColor];
  const fillColor = AppStylesV2[giftTrackingTheme.fillColor];

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'POP',
      headerLabel: {key: 'neopGlobalGifts.OrderDets.Header'},
    }),
    [onShare]
  );

  const receiverRows = useMemo(
    () => [
      {key: 'name', label: {key: 'neopGlobalGifts.OrderDets.Label3'}, value: receiverName},
      {key: 'country', label: {key: 'neopGlobalGifts.OrderDets.Label4'}, value: receiver?.country ?? ''},
      {key: 'city', label: {key: 'neopGlobalGifts.OrderDets.Label5'}, value: receiver?.city ?? ''},
      {
        key: 'contact',
        label: {key: 'neopGlobalGifts.OrderDets.Label6'},
        value: receiver?.mobileNumber ?? '',
      },
    ],
    [receiverName, receiver]
  );

  const orderRows = useMemo(
    () => [
      {key: 'id', label: {key: 'neopGlobalGifts.OrderDets.Label7'}, value: orderId ?? ''},
      {key: 'date', label: {key: 'neopGlobalGifts.OrderDets.Label8'}, value: orderDate ?? ''},
    ],
    [orderId, orderDate]
  );

  return (
    <ScreenWithScroll headerProps={headerProps}>
      {isLoading ? (
        <DetailsSkeleton cardsCount={4} />
      ) : (
        <>
      <Card style={viewStyle.trackingCard}>
        <View style={viewStyle.trackingHeaderRow}>
          <Text
            label={{key: 'neopGlobalGifts.OrderDets.Label1'}}
            textSize="M"
            weight="medium"
            color={AppStylesV2.content_heading}
          />
          <Button
            appearance="button_small"
            type="icon_action"
            iconName={isGiftTrackingExpanded ? 'UpArrow' : 'DownArrow'}
            onPress={toggleGiftTracking}
          />
        </View>

        {isGiftTrackingExpanded && (
          <View style={viewStyle.trackingBody}>
            <View style={viewStyle.trackingRow}>
              <Text
                label={{key: 'neopGlobalGifts.OrderDets.Label2'}}
                textSize="XS"
                weight="medium"
                color={AppStylesV2.content_heading}
              />
              {!!trackingUpdatedAt && (
                <View style={viewStyle.trackingTimeRow}>
                  <Icon name="Clock" width={14} height={14} stroke={AppStylesV2.content_paragraph} />
                  <Text
                    label={trackingUpdatedAt}
                    textSize="XS"
                    weight="medium"
                    color={AppStylesV2.content_paragraph}
                  />
                </View>
              )}
            </View>
            <View style={viewStyle.trackingStatusRow}>
              <Icon name={giftTrackingTheme.iconName} width={16} height={16} stroke={statusColor} />
              <Text label={giftTrackingStatusLabel} textSize="M" weight="bold" color={statusColor} />
            </View>
            <View>
              <ProgressBar percentage={giftTrackingProgress} fillColor={fillColor} height={12} />
            </View>
          </View>
        )}
      </Card>

      <Card style={viewStyle.productCard}>
        <View style={viewStyle.productImageWrapper}>
          <Image name={product?.imageUrl} style={viewStyle.productImage} resizeMode="contain" />
        </View>
        <View style={viewStyle.productInfo}>
          <View style={viewStyle.productTitleBlock}>
            <Text
              label={product?.titleLabel ?? ''}
              textSize="M"
              weight="medium"
              numberOfLines={1}
              color={AppStylesV2.content_heading}
            />
            <Text label={product?.categoryLabel ?? ''} textSize="XS" color={AppStylesV2.content_paragraph}    numberOfLines={1}/>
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
        <Text
          label={{key: 'neopGlobalGifts.OrderDets.Section1'}}
          textSize="M"
          weight="medium"
          color={AppStylesV2.content_heading}
          style={viewStyle.sectionTitle}
        />
        <View style={viewStyle.rows}>
          {receiverRows.map(row => (
            <View key={row.key} style={viewStyle.detailRow}>
              <Text label={row.label} textSize="S" color={AppStylesV2.content_paragraph} style={viewStyle.detailLabel} />
              <Text
                label={row.value}
                textSize="S"
                weight="medium"
                color={AppStylesV2.content_heading}
                style={viewStyle.detailValue}
              />
            </View>
          ))}
        </View>
      </Card>

      <Card style={viewStyle.sectionCard}>
        <View style={viewStyle.sectionTitleRow}>
          <Text
            label={{key: 'neopGlobalGifts.OrderDets.Section2'}}
            textSize="M"
            weight="medium"
            color={AppStylesV2.content_heading}
          />
        </View>
        <View style={viewStyle.rows}>
          {orderRows.map(row => (
            <View key={row.key} style={viewStyle.detailRow}>
              <Text label={row.label} textSize="S" color={AppStylesV2.content_paragraph} style={viewStyle.detailLabel} />
              <Text
                label={row.value}
                textSize="S"
                weight="medium"
                color={AppStylesV2.content_heading}
                style={viewStyle.detailValue}
              />
            </View>
          ))}
        </View>
      </Card>

      <Card style={viewStyle.sectionCard}>
        <View style={viewStyle.sectionTitleRow}>
          <Text
            label={{key: 'neopGlobalGifts.OrderDets.Section3'}}
            textSize="M"
            weight="medium"
            color={AppStylesV2.content_heading}
          />
        </View>
        <View style={viewStyle.summaryRows}>
          <View style={viewStyle.detailRow}>
            <Text
              label={{key: 'neopGlobalGifts.OrderDets.Label9'}}
              textSize="S"
              color={AppStylesV2.content_paragraph}
            />
            <AmountLabel
              amount={productsAmount}
              currency={currency}
              amountSize="M"
              currencySize="M"
              decimalSize="XS"
            />
          </View>
          <View style={viewStyle.detailRow}>
            <Text
              label={{key: 'neopGlobalGifts.OrderDets.Label10'}}
              textSize="S"
              color={AppStylesV2.content_paragraph}
            />
            <AmountLabel amount={shippingFees} currency={currency} amountSize="M" currencySize="M" decimalSize="XS" />
          </View>
          {externalFees > 0 && (
            <View style={viewStyle.detailRow}>
              <Text
                label={{key: 'Transactions.Fees'}}
                textSize="S"
                color={AppStylesV2.content_paragraph}
              />
              <AmountLabel amount={externalFees} currency={currency} amountSize="M" currencySize="M" decimalSize="XS" />
            </View>
          )}
          <View style={viewStyle.divider} />
          <View style={viewStyle.detailRow}>
            <Text
              label={{key: 'neopGlobalGifts.OrderDets.Label11'}}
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
        </>
      )}
    </ScreenWithScroll>
  );
};

export default React.memo(OrderDetails);
