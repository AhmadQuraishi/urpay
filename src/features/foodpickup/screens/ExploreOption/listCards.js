// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useCallback} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {ModalRoutes} from 'src/routes/RoutesList';
import Carousel from 'src/components/Reanimated.Carousel/carousel';
import {Util} from 'urpay/utils';
import {MapCard} from 'src/components/foodPickupComponents/resturantCard/mapCard';
import SkeletonComponent from './LoadingCard';
import API from 'src/api';

const ITEM_WIDTH = Util.Functions.GetDeviceDimensions().width;

const ListCardHolder = (props) => {
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const {data, onChange, loadingNewData, listRef} = props;

  /* Calculate Distance */
  function calculateDistance(lat1, lon1, lat2, lon2) {
    const earthRadius = 6371; // Radius of the Earth in kilometers

    function degreesToRadians(degrees) {
      return (degrees * Math.PI) / 180;
    }

    const dLat = degreesToRadians(lat2 - lat1);
    const dLon = degreesToRadians(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(degreesToRadians(lat1)) *
        Math.cos(degreesToRadians(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = earthRadius * c;
    return distance;
  }

  const renderItem = useCallback(({item, index}) => {
    const openMenu = () => {
      navigation.navigate(ModalRoutes.NGO.MENULIST, {
        id: item?.id,
        vendor_id: item?.vendor.vendor_id,
      });
    };

    function formatDistance() {
      const distance = calculateDistance(
        parseFloat(item?.lat),
        parseFloat(item?.lng),
        API.headerData.lat,
        API.headerData.long
      );
      const distanceS = parseFloat(distance).toFixed(2);
      return `${distanceS} ${t('foodPickup.km')}`;
    }

    return (
      <MapCard
        index={index}
        {...getTestId('MapCard.0d9bf6ea-d517-4cac-bad6-00259cd828e7')}
        title={i18n.language === 'ar' ? item?.name_ar : item?.name}
        image={item?.cover_image_path}
        distance={formatDistance()}
        status={item?.isopen}
        navigateTo={openMenu}
        cuisines={item?.cuisines}
        rate={item?.rate}
        prepTime={`${item?.vendor.prep_time} ${t('foodPickup.minute')}`}
        hasOffer={item?.has_offer}
        style={{
          marginVertical: 8,
          marginStart: index === 0 ? 16 : 0,
          marginEnd: 8,
        }}
      />
    );
  }, []);

  const ChangeItem = (index) => {
    onChange?.(index);
  };

  if (loadingNewData) {
    return (
      <SkeletonComponent
        {...getTestId('SkeletonComponent.30d080e3-9dff-4b34-8904-e15d798cd881')}
      />
    );
  }

  return (
    <Carousel
      {...getTestId('Carousel.300f020e-d731-4b10-abb5-3e211b995934')}
      ref={listRef}
      data={data}
      renderItem={renderItem}
      itemWidth={ITEM_WIDTH * 0.9}
      itemHeight={120}
      onSnapToItem={(index) => ChangeItem(index)}
      height={120}
      width={ITEM_WIDTH}
      initialNumToRender={50}
      contentContainerStyle={{justifyContent: 'flex-start'}}
    />
  );
};
export const ListCard = React.memo(ListCardHolder);
