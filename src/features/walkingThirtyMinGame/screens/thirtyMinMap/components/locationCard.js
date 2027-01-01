import React from 'react';
import Card from 'src/components/CardV2';
import Button from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';
import {StyleSheet, View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';
import {t} from 'i18next';
import DistanceItem from './distanceItem';
import CarItem from './carItem';

const LocationCard = ({
  item,
  handleShare,
  getEstimatedDistance,
  getEstimatedDrivingTime,
}) => {
  if (!item) return null;
  const {AppStylesV2} = useTheme();
  const {title} = item;

  return (
    <Card
      style={style.card}
      backgroundColor={AppStylesV2.background_light}
      isSelected={false}>
      <View style={style.container}>
        <View style={style.subContainer}>
          <Text weight="bold" size="16" numberOfLines={2}>
            {languageUtil.translate(title)}
          </Text>

          <View style={style.details}>
            <DistanceItem
              distance={getEstimatedDistance({
                lat: item.latitude,
                long: item.longitude,
              })}
            />
            <CarItem
              time={getEstimatedDrivingTime({
                lat: item.latitude,
                long: item.longitude,
              })}
            />
          </View>
        </View>
        <Button
          size="small"
          icon="FlatMap"
          type="primary"
          label={t('GetDirection.Button')}
          action={() => handleShare(item.latitude, item.longitude)}
        />
      </View>
    </Card>
  );
};

export default LocationCard;

const style = StyleSheet.create({
  card: {
    flexDirection: 'column',
    alignContent: 'stretch',
    padding: 16,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  subContainer: {
    flex: 1,

    flexDirection: 'column',
    gap: 16,
  },

  details: {
    flexDirection: 'row',
    gap: 16,
  },
});
