import React from 'react';
import {Marker, MapCircle} from 'react-native-maps';
import languageUtil from 'urpay/utils/languageUtil';

const PinIcon = ({marker, onPress}) => (
  <>
    <Marker
      coordinate={{
        latitude: marker.latitude,
        longitude: marker.longitude,
      }}
      title={languageUtil.translate(marker.title)}
      description={languageUtil.translate(marker.title)}
      onPress={() => onPress(marker)}
    />
  </>
);

export default PinIcon;
