// @flow

import {useNavigation} from '@react-navigation/core';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {ProductCard} from 'src/components/foodPickupComponents/productCard';
import {ModalRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import getTestId from 'urpay/utils/getTestId';

type Props = {
  merchantId: string,
  storeItem: {},
  distance: number,
};
export const StoreItem = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const menuListRef = React.useRef();
  const openMenu = () => {
    navigation.navigate(ModalRoutes.NGO.MENULIST, {
      id: props.storeItem.branchId,
      vendor_id: props.storeItem.merchantId,
    });
  };

  return (
    <>
      <ProductCard
        index={props.index}
        {...getTestId(
          'ProductCard.0ed90391-f41a-455f-a84a-9351cbcb5bef' + props.index
        )}
        key={`ProductCard.${props.index}`}
        onPress={openMenu}
        type={9}
        img={props?.storeItem?.coverImagePath}
        title={
          i18n.language === 'ar'
            ? props?.storeItem?.merchantNameAr
            : props?.storeItem?.merchantName
        }
        subTitle={
          i18n.language === 'ar'
            ? props?.storeItem?.streetAr
            : props?.storeItem?.street
        }
        rate={props?.storeItem?.rate}
        tags={[
          {
            bgColor: AppStylesV2.background_default,
            icon: 'LocationFilled',
            iconColor: AppStylesV2.primary,
            style: {},
            text:
              parseFloat(props.storeItem.distance).toFixed(1) +
              ' ' +
              t('foodPickup.km'),
            textColor: AppStylesV2.content_heading,
            type: 'white',
          },
          {
            bgColor: AppStylesV2.background_default,
            icon: 'RestaurantPreparationTime',
            iconColor: AppStylesV2.primary,
            style: {},
            text: props.storeItem.preparationTime
              ? parseInt(props.storeItem.preparationTime) +
                ' ' +
                t('foodPickup.mins')
              : '',
            textColor: AppStylesV2.content_heading,
            type: 'white',
          },
        ]}
        status={props.storeItem.isOpen}
        style={{
          marginBottom: 8,
        }}
      />
    </>
  );
};
