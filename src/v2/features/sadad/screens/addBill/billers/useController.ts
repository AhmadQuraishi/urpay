import {useCallback, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {AVATAR_SIZES} from 'src/v2/components/atoms/avatar/constants';
import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import SadadUtils from 'src/v2/features/sadad/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import languageUtil from 'src/util/languageUtil';
import {Keyboard} from 'react-native';

export const useAddBillFormController = () => {
  const [search, setSearch] = useState('');

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadAddBillBillers'>>();

  const {billers} = route.params || {};

  const onItemPress = useCallback(
    (billerId: string) => {
      Keyboard.dismiss();
      navigation.navigate(PrivateRoutes.SADAD.ADD_BILL.FORM, {
        billerId,
      });
    },
    [navigation]
  );

  const fetchData = useCallback(async () => {
    return {
      pagination: false,
      data: languageUtil
        .SearchItems(billers || [], search, {en: 'billerName'}, ['billerId'])
        .map((biller) => {
          return {
            id: biller.billerId,
            item: biller,
            title: biller.billerName,
            avatar: {
              size: AVATAR_SIZES.SMALL,
              imageName: SadadUtils.GetBillIcon(biller.billerId),
              backgroundColor: 'transparent',
            },
          };
        }),
    };
  }, [search, billers]);

  return {
    fetchData,
    setSearch,
    onItemPress,
  };
};
