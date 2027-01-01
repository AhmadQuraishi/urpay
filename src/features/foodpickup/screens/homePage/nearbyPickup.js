// @flow
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {ResturantCard} from 'src/components/foodPickupComponents/resturantCard';
import {ModalRoutes} from 'src/routes/RoutesList';
import ScrollViewWithRefresh from 'src/components/ScreenWithRefresh';
import {AppStylesV2} from 'src/AppV2.style';

type Props = {
  header: () => void,
  data: [],
  loadMore: () => void,
  footer: () => void,
  isLoading: boolean,
};
export const NearbyPickup = (props: Props) => {
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const renderItem = ({item, index}) => {
    const openMenu = () => {
      navigation.navigate(ModalRoutes.NGO.MENULIST, {
        id: item?.id,
        vendor_id: item?.vendor.vendor_id,
      });
    };

    return (
      <ResturantCard
        {...getTestId(
          'ResturantCard.ae3b026d-9044-420d-8191-4da63f8e48be' + index
        )}
        index={index}
        key={`ResturantCard.${index}`}
        title={i18n.language === 'ar' ? item?.name_ar : item?.name}
        backgroundImage={item?.cover_image_path}
        distance={`${item?.distance.toFixed(2)} ${t('foodPickup.km')}`}
        upperLeftImage={item?.vendor?.avatar}
        status={item?.isopen}
        navigateTo={openMenu}
        hasOffer={item?.has_offer}
        rate={item?.rate}
        style={{
          marginVertical: 8,
          marginHorizontal: 16,
        }}
      />
    );
  };

  return (
    <ScrollViewWithRefresh
      {...getTestId(
        'ScrollViewWithRefresh.4ce66ff7-bf8b-4e37-a4b3-a629bb655c2e'
      )}
      data={props.data}
      renderHeader={props.header}
      footerComponent={props.footer}
      renderComponent={renderItem}
      keyExtractor={(item, index) => `${index}:Restaurant`}
      onLoadMore={props.loadMore}
      onRefresh={props.onRefresh}
      isRefreshing={props.isRefreshing}
      asFlatList={true}
      isNoLineSeperater={true}
      bgColor={AppStylesV2.background_default}
      isDark={true}
    />
  );
};
