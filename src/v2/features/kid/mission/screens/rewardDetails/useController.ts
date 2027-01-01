import {useCallback} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import Clipboard from '@react-native-clipboard/clipboard';
import {useDispatch} from 'react-redux';
import {t} from 'i18next';
import {SetToast} from 'urpay/redux/redux.actions/setToast';

export type RewardDetailsParams = {
  rewardAmount: number;
  rewardType: 'MONEY' | 'DIGITAL';
  sentDate?: string;
  voucherCode?: string;
  voucherImage?: string;
};

const useRewardDetailsController = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const params = route.params as RewardDetailsParams;

  const {
    rewardAmount,
    rewardType,
    sentDate,
    voucherCode,
    voucherImage,
  } = params;

  const isDigital = rewardType === 'DIGITAL';

  const goBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const copyVoucherCode = useCallback(() => {
    if (voucherCode) {
      Clipboard.setString(voucherCode);
      dispatch(SetToast(t('neopFamilyWallet.Voucher.Copied'), 'success'));
    }
  }, [voucherCode, dispatch]);

  return {
    rewardAmount,
    rewardType,
    sentDate,
    voucherCode,
    voucherImage,
    isDigital,
    goBack,
    copyVoucherCode,
  };
};

export default useRewardDetailsController;
