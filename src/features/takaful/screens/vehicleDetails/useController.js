// @flow

import {useNavigation, useRoute} from '@react-navigation/core';
import {useCallback, useMemo} from 'react';
import {useTranslation} from 'react-i18next';

import {useTheme} from 'src/Theme/useTheme';
import {PrivateRoutes} from 'src/routes/RoutesList';
import styles from './styles';

import {useStyle} from 'src/Theme/useStyle';
import languageUtil from 'urpay/utils/languageUtil';

const useController = () => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();

  const style = useStyle(styles);
  const route = useRoute();

  const {vehicleInfo} = route.params || {};
  const {VehicleInfo} = vehicleInfo || {};

  const data = useMemo(() => {
    const data1 = [
      {
        label: t('Takaful.VehiManu.Label1'),
        value: languageUtil.GetVariableTranslation({
          en: VehicleInfo?.vehicleMakerDescription,
          ar: VehicleInfo?.vehicleMakerDescription,
        }),
      },
      {label: 'line', value: ''},
      {
        label: t('Takaful.VehiManu.Label2'),
        value: languageUtil.GetVariableTranslation({
          en: VehicleInfo?.vehicleModelDescription,
          ar: VehicleInfo?.vehicleModelDescription,
        }),
      },
      {label: 'line', value: ''},
      {
        label: t('Takaful.VehiManu.Label3'),
        value: VehicleInfo?.sequenceNumber,
      },
      {label: 'line', value: ''},
      {
        label: t('Takaful.VehiManu.Label4'),
        value: VehicleInfo?.chassisNumber,
      },
    ];

    return [...data1];
  }, []);

  const onPressNext = useCallback(() => {
    navigation.navigate(PrivateRoutes.TAKAFUL.COVERAGE, {
      ...route.params,
    });
  }, [navigation, route.params]);

  const arPlateNumber = VehicleInfo?.plateNumber
    .toLocaleString('ar-EG')
    .replace(/٬/g, '')
    .split('')
    .reverse()
    .join(' ');

  return {
    t,
    AppStylesV2,
    style,
    data,
    onPressNext,
    arPlateNumber,
    VehicleInfo,
  };
};
export default useController;
