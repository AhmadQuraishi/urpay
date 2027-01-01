// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useCallback, useState} from 'react';
import {ActivityIndicator, DeviceEventEmitter, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import Text from '../../components/Text';
import Button from '../../components/ButtonV2';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import type {SendMoneyToURPayContextType} from './sendMoneyToURPayProcess';
import {CostumeKeyboard} from '../../components/CostumKeyboard';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {ProgressBar} from '../../components/ProgressBar';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getUserAvailableBalance,
  getUserOutgoingMonthlyLimit,
  getUserTierDetails,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {RequestMoney} from '../../components/kidRequestMoney/requestMoney';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useFocusEffect, useNavigation} from '@react-navigation/core';
import _ from 'lodash';
import {useLimitConsumption} from '../../hooks/useLimitConsumption';
import {Loader} from '../../components/Loader/Loader.tsx';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';

export const SendMoneyToURPayProcessEnterAmount = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const [amount, setAmount] = React.useState('');
  const keyboardRef = React.useRef();
  const tierDetails = useSelector(getUserTierDetails);
  const userWallets = useSelector(getUserWallets);
  const outgoingMonthlyLimit = useSelector(getUserOutgoingMonthlyLimit);
  const availableBalance = useSelector(getUserAvailableBalance);

  const multiStepContext: SendMoneyToURPayContextType =
    React.useContext(MultiStepFlowContext);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const {limit, getConsumption, consumptionLoading} = useLimitConsumption(1500);
  const [loading, setLoading] = useState(false);
  const requestMoneyRef = React.useRef();
  const navigation = useNavigation();
  const [notAllowed, setNotAllowed] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getConsumption(userWallets[0].id, 'OUTGOING').then();
    }, [userWallets[0].id])
  );

  React.useEffect(() => {
    if (!multiStepContext?.flowDetails?.backendName) {
      getImage().then();
    }
  }, []);

  const getImage = async () => {
    try {
      const response =
        await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
          mobile: multiStepContext.flowDetails.mobile,
        });
      if (response.withError) {
        Util.Functions.isRateLimitExceeded(response.errorCode) &&
          setNotAllowed(true);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      multiStepContext.setFlowDetails({
        userImg: response.body.img,
        backendName: languageUtil.translate(response.body.name),
      });
    } catch (e) {
      Util.Functions.isRateLimitExceeded(e.errorCode) && setNotAllowed(true);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      console.error(e);
    }
  };

  const onConfirm = async () => {
    setLoading(true);
    if (Number(amount) > availableBalance) {
      Util.Functions.Alert(
        t('general.insufficient'),
        t('general.messages.32', {
          amt1: Number(amount - availableBalance).toFixed(2),
        }),
        'funds',
        t('general.yes'),
        t('general.cancel'),
        (id, isSuccess) => {
          if (isSuccess === true) {
            if (tierDetails.code === 'FAMILY') {
              requestMoneyRef.current.open('top');
            } else
              DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
          }
        }
      );
      return;
    }
    try {
      if (multiStepContext.flowDetails.isURPay === false) {
        multiStepContext.setFlowDetails({
          amount: Number(amount),
          txnAmt: Number(amount),
          vatAmt: 0,
          feeAmt: 0,
          total: Number(amount),
        });
        multiStepContext.setActiveStep(2);
        return;
      }
      const response = await API.API_Calls.Transfers.walletToMobileValidation({
        amt: parseFloat(amount),
        currency: 'SAR',
        paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
        sourceWalletNum: userWallets[0].id,
        targetMobileNum: multiStepContext.flowDetails.mobile,
      });

      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      const txnAmt = parseFloat(amount);
      const txnVat = response.body[0]?.vatAmt?.value || 0;
      const feeCategory = response.body[0]?.category;
      const feePercentage = response.body[0]?.percentage || 0;
      const txnFee = response.body[0]?.feeAmt?.value || 0;
      //get total and correct fee amount
      const calculation = Util.Functions.CalculateFees({
        category: feeCategory,
        percentage: feePercentage,
        txnAmt: txnAmt,
        vatAmt: txnVat,
        feeAmt: txnFee,
      });
      multiStepContext.setFlowDetails({
        amount: Util.Functions.MoneyFormatRemove(amount),
        txnAmt: txnAmt,
        vatAmt: txnVat,
        feeAmt: calculation.fee,
        total: calculation.total,
      });
      setLoading(false);
      multiStepContext.setActiveStep(2);
      return;
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  if (consumptionLoading) {
    return <Loader visible />;
  }

  return (
    <View
      {...getTestId('View.b06fde2f-7807-4e56-a6c2-839d26794f0e')}
      style={{height: '100%', paddingHorizontal: 20}}>
      <View
        {...getTestId('View.9a0bb2b2-349a-480c-9f69-5c40952e7f6d')}
        style={{
          flex: 1,
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        {amount === '' ? (
          <Text
            {...getTestId('Text.268ff89e-9bb1-4a18-8621-ed4e9a37a93d')}
            size={30}
            color={AppStylesV2.content_paragraph}>
            {'00.00'}
          </Text>
        ) : (
          <Text
            {...getTestId('Text.7087c3f0-ec74-40c0-aeed-e89b060ed1cd')}
            size={30}>
            {amount}
          </Text>
        )}
        <Text
          {...getTestId('Text.da068421-0e0d-4461-bd14-cf6f60da28ce')}
          size={20}
          style={{marginStart: 10}}>
          {t('general.sar')}
        </Text>
      </View>
      <View
        {...getTestId('View.cc6468fe-f18f-46c9-895c-8425fed2c0a2')}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 30,
        }}>
        <View
          {...getTestId('View.81c0e422-11a5-41ca-b5e1-4a981c7951a6')}
          style={{
            width: '90%',
            marginBottom: 20,
          }}>
          {limit.percent !== null ? (
            <>
              <View
                {...getTestId('View.67cf0bf5-0f1e-4a6d-9271-e5a06a60e1c7')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 5,
                }}>
                <View
                  {...getTestId('View.6124477e-12f3-4a5d-b5ae-311cc8491c47')}>
                  <Text
                    {...getTestId('Text.b399fc4f-5f4c-4f01-b84e-8034b6eeecfe')}
                    weight={'regular'}
                    color={AppStylesV2.content_paragraph}
                    align={'left'}>
                    {t('topUp.remainingLimit')}
                  </Text>
                  <Text
                    {...getTestId('Text.1c052c28-28fa-47ce-b9cf-3fa8cf8c7956')}
                    size={2}
                    weight={'bold'}
                    align={'left'}
                    color={AppStylesV2.content_paragraph}>
                    {`${t('general.sar')} ${Util.Functions.MoneyFormat(
                      limit.remainingLimit
                    )}`}
                  </Text>
                </View>
                <View
                  {...getTestId('View.8ae7dadb-ab83-43a9-af41-a198bdbd937b')}>
                  <Text
                    {...getTestId('Text.f85f6f4f-12f3-40e9-89e9-df70e9342c8b')}
                    weight={'regular'}
                    color={AppStylesV2.content_paragraph}
                    align={'right'}>
                    {t('topUp.monthlyTopUpLimit')}
                  </Text>
                  <Text
                    {...getTestId('Text.29d187f5-3375-432f-95df-7b369be4f420')}
                    size={2}
                    weight={'bold'}
                    color={AppStylesV2.content_paragraph}
                    align={'right'}>
                    {`${t('general.sar')} ${Util.Functions.MoneyFormat(
                      limit.total
                    )}`}
                  </Text>
                </View>
              </View>
              <ProgressBar
                startColor={AppStylesV2.primary}
                endColor={AppStylesV2.primary}
                percentage={limit.percent}
                style={{borderRadius: 5}}
              />
            </>
          ) : (
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.55923690-a95d-40e1-9a42-3d1eb1ff1c5f'
              )}
              size={'small'}
            />
          )}
        </View>
        <CostumeKeyboard
          {...getTestId('CostumeKeyboard.c145fd75-2f20-4972-af2f-df42fbaf1577')}
          ref={keyboardRef}
          onTextChange={(val) => {
            setAmount(val);
          }}
          forceDeleteTrigger={true}
          initialValue={''}
          withDot={true}
        />
        <PageSpace
          {...getTestId('PageSpace.d14312bf-d803-43e4-b373-13326bced8ec')}
        />
        <Button
          label={t('dashboard.next')}
          action={onConfirm}
          loading={loading}
          disabled={Number(amount) < 1 || notAllowed}
          containerStyle={{width: '100%'}} // flex : 1 double check later
        />
      </View>
      <RequestMoney
        {...getTestId('RequestMoney.147d6123-f343-4660-9c71-7303b96569d8')}
        ref={requestMoneyRef}
        onClose={() => {
          multiStepContext.close();
          navigation.goBack();
        }}
      />
    </View>
  );
};
