// @flow

import {useNavigation} from '@react-navigation/core';
import {StackActions} from '@react-navigation/native';
import React, {useCallback, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useTheme} from 'src/Theme/useTheme';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {mmkvStorage} from 'urpay/hooks';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils/index';

const useController = () => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [backPressed, setOnBackPressed] = React.useState(0);
  const [activeStep, setActiveStep] = React.useState(0);

  const dispatch = useDispatch();

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);

  const data = useMemo(() => {
    const bgColors = [
      AppStylesV2.solid_color_12,
      AppStylesV2.secondary_yellow,
      AppStylesV2.new_color_4,
      AppStylesV2.new_color_18,
      AppStylesV2.new_color_20,
    ];
    const config = Util.RemoteConfig.getTakafulMotorConfig();
    return config.tutorial.map((item, index) => {
      return {
        title: t(item.title),
        imageEn: item.image?.en,
        imageAr: item.image?.ar,
        backgroundColor: bgColors[index],
      };
    });
  }, [AppStylesV2, t]);

  const onPressNext = useCallback(async () => {
    mmkvStorage.set(Util.Constants.MMKV_KEYS.TAKAFUL, JSON.stringify(true));
    navigation.dispatch(StackActions.replace(PrivateRoutes.TAKAFUL.PLANS));
  }, [navigation]);

  const onPressBack = useCallback(() => {
    setOnBackPressed(backPressed + 1);
  }, [backPressed]);

  return {
    t,
    data,
    onPressNext,
    backPressed,
    setOnBackPressed,
    activeStep,
    setActiveStep,
    onPressBack,
    AppStylesV2,
  };
};
export default useController;
