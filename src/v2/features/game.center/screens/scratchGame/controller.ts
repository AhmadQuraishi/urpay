import {useCallback, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import API from 'urpay/api';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';

type ScratchGameParams = {
  transactionId?: string;
  mto?: string;
  initialStep?: number;
  gameType?: string;
  voucherValue?: number;
  voucherName?: string;
  transactionAmount?: number;
  campaignId?: string;
  deliveryOption?: string;
  countryCode?: string;
  onSuccess?: () => void;
};

export type ScratchGameValues = {
  transactionId?: string;
  mto?: string;
  activeStep: number;
  gameType?: string;
  voucherValue?: number;
  voucherName?: string;
  transactionAmount?: number;
  campaignId?: string;
  deliveryOption?: string;
  countryCode?: string;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const params = (route?.params || {}) as ScratchGameParams;

  const [values, setValues] = useState<ScratchGameValues>({
    transactionId: params.transactionId,
    mto: params.mto,
    activeStep: params.initialStep || 0,
    gameType: params.gameType,
    voucherValue: params.voucherValue,
    voucherName: params.voucherName,
    transactionAmount: params.transactionAmount,
    campaignId: params.campaignId,
    deliveryOption: params.deliveryOption,
    countryCode: params.countryCode,
  });

  useFocusEffect(
    useCallback(() => {
      dispatch(SetIsTabsShowing(false));

      return () => {
        dispatch(SetIsTabsShowing(true));
      };
    }, [dispatch])
  );

  const setInternalValues = useCallback(
    (valuesInternal: Partial<ScratchGameValues>) => {
      setValues((previousValues) => ({
        ...previousValues,
        ...valuesInternal,
      }));
    },
    []
  );

  const onPlayNow = useCallback(() => {
    setInternalValues({
      activeStep: (values.activeStep || 0) + 1,
    });
  }, [setInternalValues, values.activeStep]);

  const onNoThanks = useCallback(async () => {
    setLoading(true);

    try {
      await API.API_Calls.Games.updateRewardStatus({
        redemptionStatus: 'NONEED',
        transactionId: values.transactionId,
      });
    } catch (error) {
      console.error('Failed to update scratch game reward status:', error);
    } finally {
      setLoading(false);
      navigation.goBack();
    }
  }, [navigation, values.transactionId]);

  return {
    values,
    setInternalValues,
    loading,
    onPlayNow,
    onNoThanks,
    onSuccess: params.onSuccess,
  };
};

export default useController;
