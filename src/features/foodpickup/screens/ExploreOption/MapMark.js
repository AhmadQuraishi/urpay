// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Marker} from 'react-native-maps';
import Icon from 'src/components/IconsV2';

const MapMarkHolder = (props) => {
  const {item, index, isSelectedItem, onPress, key} = props;

  const markerCoordinate = {
    latitude: item?.lat ? parseFloat(item?.lat) : 0,
    longitude: item?.lng ? parseFloat(item?.lng) : 0,
  };

  return (
    <>
      <Marker
        {...getTestId('Marker.14b219a6-1ce9-4947-bb27-b40eb784c2ce.' + index)}
        key={key}
        coordinate={markerCoordinate}
        style={{zIndex: isSelectedItem ? 1008 : 1000}}
        onPress={() => onPress(item, index)}>
        <Icon
          {...getTestId('Icon.1a9bbbc4-8941-404c-ac99-24a858309248.' + index)}
          name={isSelectedItem ? 'activeMapPin' : 'inactiveMapPin'}
          width={27}
          height={32}
        />
      </Marker>
    </>
  );
};
export const MapMark = MapMarkHolder;
