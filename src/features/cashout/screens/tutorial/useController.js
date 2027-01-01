//@flow
import {useCallback, useEffect, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {StackActions, useNavigation} from '@react-navigation/native';

import {SetIsTabsShowing} from 'src/redux/redux.actions';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';
import AppContext from 'src/util/AppContext';

//$FlowFixMe
const useController = () => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, [dispatch]);

  const data = useMemo(
    () => [
      {
        title: t('CashATMs.How.Label1'),
        backgroundColor: AppStylesV2.solid_color_12,
        imageAr: 'QRCashOutStep1Ar',
        imageEn: 'QRCashOutStep1En',
      },
      {
        title: t('CashATMs.How.Label2'),
        backgroundColor: AppStylesV2.secondary_yellow,
        imageAr: 'QRCashOutStep2Ar',
        imageEn: 'QRCashOutStep2En',
      },
      {
        title: t('CashATMs.How.Label3'),
        backgroundColor: AppStylesV2.new_color_4,
        imageAr: 'QRCashOutStep3En',
        imageEn: 'QRCashOutStep3En',
      },
    ],
    [t, AppStylesV2]
  );

  const onPressNext = useCallback(() => {
    AppContext.put(
      Util.Constants.MMKV_KEYS.ATM_QR_CASHOUT_ONBOARDED,
      true,
      true
    );
    navigation.dispatch(StackActions.replace(PrivateRoutes.CASHOUT.AMOUNT));
  }, [navigation]);

  return {
    onPressNext,
    data,
  };
};

export default useController;
