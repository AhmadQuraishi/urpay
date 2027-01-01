// @flow
import React from 'react';
import {View} from 'react-native';
import {TextV2} from 'src/components/TextV2';
import Card from 'src/components/CardV2';
import DeliveryAddressCardSkelton from './DeliveryAddressCardSkelton';
import styles from './styles';
import {useTheme} from 'src/Theme/useTheme';
import Button from 'src/components/ButtonV2';
import {useTranslation} from 'react-i18next';

type DeliveryAddressCardProps = {
  address: {
    id: string,
    locationName: string,
    address: string,
    isDefault: boolean,
    placeholder?: boolean,
  },
  onPress: () => void,
  onSetDefault: () => void,
};

const DeliveryAddressCard = ({
  address,
  onPress,
  onSetDefault,
}: DeliveryAddressCardProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  if (address.placeholder) {
    return <DeliveryAddressCardSkelton />;
  }

  return (
    <Card
      style={styles.mainContainer}
      onPress={onPress}
      testID="delivery-address-card">
      <View style={styles.contentContainer}>
        <TextV2
          size={16}
          weight="bold"
          color={AppStylesV2.content_heading}
          style={styles.title}>
          {address.locationName}
        </TextV2>
        <TextV2
          size={14}
          color={AppStylesV2.content_paragraph}
          style={styles.address}>
          {address.address}
        </TextV2>
        <View style={styles.footer}>
          {address.isDefault ? (
            <TextV2
              size={12}
              color={AppStylesV2.content_success}>
              {t('Default Address')}
            </TextV2>
          ) : (
            <Button
              label={t('Set as Default')}
              type="secondary"
              size="small"
              onPress={onSetDefault}
            />
          )}
        </View>
      </View>
    </Card>
  );
};

export default DeliveryAddressCard;