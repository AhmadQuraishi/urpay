import React, {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Card from 'src/v2/components/atoms/card';
import Image from 'src/v2/components/atoms/media/image';
import Icon from 'src/v2/components/atoms/media/icon';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import MarqueeText from 'src/v2/features/marketplace/digital/components/MarqueeText';
import OrderDetailsCardSkelton from 'src/v2/features/marketplace/digital/components/OrderDetailsCard/orderDetailsCardSkelton';
import {
  getImagePathForType,
  getProductImageFullPath,
} from 'src/v2/features/marketplace/digital/util';
import {MediaGalleryEntryRole} from 'src/v2/features/marketplace/api/marketplace.types';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

export interface DigitalStoreOrderItemCardProps {
  item: any;
  selected: boolean;
  onSelect: (item: any) => void;
}

const DigitalStoreOrderItemCard: React.FC<DigitalStoreOrderItemCardProps> = ({
  item,
  selected,
  onSelect,
}) => {
  const viewStyles = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const isVirtual = item?.type === 'virtual';
  const voucherCode =
    item?.voucher_details?.voucher_code ||
    item?.vouchers_items?.[0]?.voucher_code;
  const serialNumber =
    item?.voucher_details?.serial_number ||
    item?.vouchers_items?.[0]?.serial_number;

  const imageUrl = useMemo(() => {
    if (!Array.isArray(item?.media_gallery_entries)) {
      return null;
    }
    return getProductImageFullPath(
      getImagePathForType(
        item?.media_gallery_entries,
        MediaGalleryEntryRole.Thumbnail
      )
    );
  }, [item]);

  if (item.placeholder) {
    return <OrderDetailsCardSkelton />;
  }

  return (
    <Card style={viewStyles.mainContainer}>
      <View style={viewStyles.contentContainer}>
        <Image
          style={viewStyles.image}
          sourceType="image"
          name={imageUrl ? imageUrl : 'defaultImgOption1'}
          resizeMode="contain"
        />
        <View style={viewStyles.rightContentContainer}>
          <View style={viewStyles.nameRowContainer}>
            <View style={viewStyles.nameContainer}>
              <View style={{marginBottom: 6}}>
                <MarqueeText text={item.name} />
              </View>
              <AmountLabel
                amount={item.original_price}
                amountSize="M"
                currencySize="M"
                decimalSize="XS"
              />
            </View>
            <TouchableOpacity onPress={() => onSelect(item)}>
              {selected ? (
                <View style={viewStyles.selectedIndicator}>
                  <View style={viewStyles.checkMark} />
                </View>
              ) : (
                <Icon name="SelectionCircle" width={22} height={22} />
              )}
            </TouchableOpacity>
          </View>
          {voucherCode || serialNumber ? (
            <View style={viewStyles.voucherContainer}>
              <View style={viewStyles.voucherTextContainer}>
                <Text
                  textSize="XXS"
                  color={AppStylesV2.content_paragraph}
                  label={
                    isVirtual
                      ? t('Digitals.Details.Label1', 'Your Code:')
                      : t('UrpayStore.Purchased.Label9', 'Serial No.')
                  }
                />
                <Text
                  textSize="XS"
                  color={AppStylesV2.content_heading}
                  numberOfLines={1}
                  label={`${isVirtual ? voucherCode : serialNumber} `}
                />
              </View>
            </View>
          ) : null}
        </View>
      </View>
    </Card>
  );
};

export default DigitalStoreOrderItemCard;