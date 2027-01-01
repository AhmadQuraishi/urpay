// @flow
import getTestId from 'urpay/utils/getTestId';
import { View, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from '../../../../components/LottieView';
import Text from '../../../../components/TextV2';
import { useTranslation } from 'react-i18next';
import type { WalletToWalletMultiStepType } from '../WalletToWallet.types';
import React, { useContext, useEffect, useState } from 'react';
import { MultiStepFlowContext } from '../../../../components/MultiStepFlow/multiStepFlow';
import { useNavigation } from '@react-navigation/native';
import { Util } from 'urpay/utils';
import { AppHeader } from '../../../../components/AppHeaderV2';
import moment from 'moment';
import API from 'urpay/api';
import useTimedApiCaller from '../hooks/useTimedApiCaller';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { useTheme } from 'src/Theme/useTheme';

const IVR_CALL_STATUSES = Util.Constants.IVR_CALL_STATUSES;

export const W2WIVR = () => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const { height, width } = Util.Functions.GetDeviceDimensions();
  const [counter, setCounter] = React.useState('');
  const multiStepContext: WalletToWalletMultiStepType =
    useContext(MultiStepFlowContext);
  const navigation = useNavigation();
  const intervalVar = React.useRef();

  const requestId = multiStepContext.state.requestId;

  const dispatch = useDispatch();

  const showToast = (message) => {
    dispatch(SetToast(message, 'danger'));
  };

  const checkIVRStatus = async (callback) => {
    try {
      const response = await API.API_Calls.Transfers.getIVRCallStatus({
        requestId,
      });

      const statusCode = response?.statusCode;
      if (statusCode === IVR_CALL_STATUSES.PENDING_IVR_RESPONSE) {
        return;
      }

      switch (statusCode) {
        case IVR_CALL_STATUSES.TRANSACTION_SUCCEEDED:
          multiStepContext.mergeState({
            activeStep: 8,
            txnId: response?.transactionReferenceId,
          });
          break;
        case IVR_CALL_STATUSES.IVR_REJECTED:
          multiStepContext.cross();
          showToast(t('W2W.TransferCanceled2.ErrorMsg'));
          break;
        case IVR_CALL_STATUSES.TRANSACTION_FAILED:
          multiStepContext.cross();
          showToast(t('W2W.TransferCanceled1.ErrorMsg'));
          break;
        default:
          multiStepContext.cross();
          showToast(t('W2W.TransferCanceled1.ErrorMsg'));
          break;
      }
    } catch (e) {
      showToast(t('W2W.TransferCanceled1.ErrorMsg'));
    }
  };

  useTimedApiCaller(checkIVRStatus);

  useEffect(() => {
    if (intervalVar.current) {
      clearInterval(intervalVar.current);
      intervalVar.current = null;
    }

    const counter = moment().add(3, 'minutes');
    setCounter('00:00');
    intervalVar.current = setInterval(() => {
      const now = moment();
      let result = counter.diff(now);
      result = moment.duration(result);
      const seconds = `${result.seconds()}`;
      const minutes = `${result.minutes()}`;
      setCounter(`${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`);
      if (result.seconds() < 0) {
        clearInterval(intervalVar.current);
        intervalVar.current = null;
        setCounter('00:00');
        if (result.minutes() < 1) {
          multiStepContext.cross();
        }
      }
    }, 1000);
  }, []);

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.6bc3e997-9198-4962-91a7-eaeb995ed9dc')}
      style={{
        flex: 0,
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      <AppHeader disableSafeArea 
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('IVR.Transfer.Title')}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: multiStepContext.cross,
          },
        ]}
      />
      <View
        {...getTestId('View.829c42ba-3ead-4470-8426-2e92306ff2bb')}
        style={[
          {
            backgroundColor: AppStylesV2.background_default,
          },
          {
            top: 0,
            height: '100%',
            alignItems: 'center',
            marginHorizontal: 22,
          },
        ]}
      >
        <LottieView
          {...getTestId('LottieView.7155f134-f6d8-4f1d-82fa-3be6d31f49c1')}
          name={'IVRCALL_ANIMATION'}
          style={{ height: width * 0.7, width: width * 0.5 }}
        />
        <Text
          {...getTestId('Text.0eb7d0ea-d246-4dc4-9fb4-21ae542d9abd')}
          size="16"
          align={'center'}
          color={AppStylesV2.content_paragraph}
          weight={'bold'}
          style={{ marginTop: 32 }}
        >
          {t('IVR.Transfer.Description')}
        </Text>

        <Text
          {...getTestId('Text.1287d84d-fb83-44c5-bdec-c8a9aaea5602')}
          align={'center'}
          weight={'bold'}
          size={'46'}
          color={AppStylesV2.content_heading}
          style={{
            marginTop: 51,
          }}
        >
          {counter}
        </Text>
      </View>
    </SafeAreaView>
  );
};
