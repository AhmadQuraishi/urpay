// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { View, TouchableOpacity, Platform, Linking } from 'react-native';
import Text from 'src/components/Text';
import { useTranslation } from 'react-i18next';

import { Dashboard_HeaderText } from 'src/container/dashboard/headerText';

import Icon from 'src/components/Icons';
import ButtonV2 from 'src/components/ButtonV2';
type Props = { order: any };
export const Location = (props: Props): React.Node => {
  const { t, i18n } = useTranslation();
  const openGoogleMaps = (lat, long) => {
    const latitude = lat;
    const longitude = long;
    const url = Platform.select({
      ios: `comgooglemaps-x-callback://?daddr=${latitude},${longitude}&directionsmode=driving`,
      // android: `geo:0,0?q=${latitude}،${longitude}`,
      android: `http://maps.google.com/maps?daddr=${latitude},${longitude}`,
    });

    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        return Linking.openURL(url);
      } else {
        return Linking.openURL(url);
      }
    });
  };

  return (
    <View
      {...getTestId('View.6a32c311-14dd-4dbc-87b1-f1bbe2a5be9c')}
      style={[
        {
          paddingHorizontal: 20,
          paddingVertical: 5,
        },
      ]}
    >
      <ButtonV2
        {...getTestId('ButtonV2.da8126a6-5ee9-4d89-a0a9-6372dd733475')}
        icon={'Location2'}
        iconSize={20}
        label={t('foodPickup.showOnMap', 'Show on map')}
        action={() =>
          openGoogleMaps(props.order.locationLat, props.order.locationLng)
        }
        type={'secondary'}
        cornerRadius={16}
        fontStyle={{ fontSize: 14 }}
        size={'large'}
        style={{ height: 48, padding: 10 }}
      />
    </View>
  );
};
