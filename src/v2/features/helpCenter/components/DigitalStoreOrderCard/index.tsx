import React from 'react';
import {useTranslation} from 'react-i18next';
import View from 'src/v2/components/atoms/view';
import {DigitalOrderHistory} from 'src/v2/features/marketplace/api/marketplace.types';
import {formateDate} from 'src/v2/features/marketplace/digital/util';
import {
  getImagePathForType,
  getProductImageFullPath,
} from 'src/v2/features/marketplace/digital/util';
import {MediaGalleryEntryRole} from 'src/v2/features/marketplace/api/marketplace.types';
import StackedAvatars from 'src/v2/features/marketplace/digital/components/StackedAvatars';
import MarketPlaceOrderStatus from 'src/v2/features/marketplace/components/OrderStatus';
import Card from 'src/v2/components/atoms/card';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Text from 'src/v2/components/atoms/text';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

export interface DigitalStoreOrderCardProps {
  order: DigitalOrderHistory;
  onSelected?: (order: DigitalOrderHistory) => void;
}

const DigitalStoreOrderCard: React.FC<DigitalStoreOrderCardProps> = ({
  order,
  onSelected,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyles = useStyle(styles);
  const {t} = useTranslation();

  const shipmentStatuses =
    order?.items?.map((shipment) => shipment?.shipment_status) || [];

  return (
    <Card
      style={viewStyles.mainContainer}
      onPress={() => {
        onSelected?.(order);
      }}>
      <View style={viewStyles.orderNumberContainer}>
        <View>
          <Text
            textSize="M"
            weight="regular"
            color={AppStylesV2.content_heading}
            style={viewStyles.orderNumber}
            label={`${t('digitalMarketplace.orderNo')}${order.increment_id}`}
          />
          <Text
            textSize="XS"
            weight="regular"
            color={AppStylesV2.content_paragraph}
            label={formateDate(order.created_at, 'order')}
          />
        </View>
        <MarketPlaceOrderStatus
          status={order.status}
          shipmentStatuses={shipmentStatuses as any}
        />
      </View>
      <View style={viewStyles.amountContainer}>
        <AmountLabel
          amount={`${order.grand_total}`}
          amountSize="XL"
          decimalSize="M"
          currencySize="XL"
        />
        <StackedAvatars
          avatars={order?.items?.map((item) =>
            getProductImageFullPath(
              getImagePathForType(
                item?.media_gallery_entries,
                MediaGalleryEntryRole.Thumbnail
              )
            )
          )}
          maxAvatarToShow={3}
        />
      </View>
    </Card>
  );
};

export default DigitalStoreOrderCard;