// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';

import Text from '../../components/Text';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import LabelValue from '../../components/LabelValue/labelValue';
import type {SendMoneyToURPayContextType} from './sendMoneyToURPayProcess';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import PageContainer from '../../components/PageContainer';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  nextStep(): void,
};
const SendMoneyToURPayProcessConfirmation = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const multiStepContext: SendMoneyToURPayContextType =
    React.useContext(MultiStepFlowContext);
  const [submitting, setSubmitting] = React.useState(false);

  const userMobile = useSelector(getUserMobile);
  const userWallets = useSelector(getUserWallets);

  const {t} = useTranslation();
  const dispatch = useDispatch();

  const transferDetails = [
    ...(multiStepContext.flowDetails.isURPay
      ? [
          {
            label: t('sendMoney.recipientName'),
            value: multiStepContext.flowDetails.name,
            bold: true,
          },
          {
            label: 'line',
            value: '',
          },
        ]
      : []),
    {
      label: t('sendMoney.recipientNumber'),
      value: multiStepContext.flowDetails.formattedMobile,
      bold: true,
    },
    {label: 'line', value: '', bold: false},
    {
      label: t('sendMoney.transferReason'),
      value: multiStepContext.flowDetails.reason || '---',
      bold: true,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('general.note'),
      value: multiStepContext.flowDetails.note || '---',
      bold: true,
    },
  ];

  const amountDetails = [
    {
      label: t('transfer.amount'),
      type: 'amount',
      value: Util.Functions.MoneyFormat(multiStepContext.flowDetails.txnAmt),
      bold: true,
    },
    {label: 'line', value: '', bold: false},
    {
      label: t('general.fee'),
      type: multiStepContext.flowDetails.feeAmt ? 'amount' : '',
      value: multiStepContext.flowDetails.feeAmt
        ? Util.Functions.MoneyFormat(multiStepContext.flowDetails.feeAmt)
        : t('transfer.free'),
      bold: true,
    },
    {label: 'line', value: '', bold: false},
    {
      label: t('general.vat'),
      type: multiStepContext.flowDetails.vatAmt ? 'amount' : '',
      value: multiStepContext.flowDetails.vatAmt
        ? Util.Functions.MoneyFormat(multiStepContext.flowDetails.vatAmt)
        : t('transfer.free'),
      bold: true,
    },
    {label: 'line', value: '', bold: false},
    {
      label: t('transfer.total'),
      type: 'amount',
      value: Util.Functions.MoneyFormat(
        Number(multiStepContext.flowDetails.total)
      ),
      bold: true,
    },
  ];

  const onConfirm = async () => {
    setSubmitting(true);
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose:
          multiStepContext.flowDetails.isURPay === false
            ? Util.Constants.OTP_GENERATION_PURPOSE.MONEY_GIFT
            : Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET,
        params: {
          sourceWalletNumber: userWallets[0].id,
          targetMobileNumber: multiStepContext.flowDetails.mobile,
          Amount: multiStepContext.flowDetails.amount.toString(), // OR AMOUNT
        },
      });
      if (response.withError === true) {
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      multiStepContext.setFlowDetails({otpRef: response.body.OTPReference});
      multiStepContext.setActiveStep(4);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setSubmitting(false);
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.6b4eebf2-45ba-47ed-9d85-3769eb36ccb2')}
      withPadding={true}
      // TODO check this scroll
      withScroll={true}
      // withBottomPadding={true}
      // bgColor={AppStylesV2.background_light}
      style={{
        //height: '100%',
        // TODO check this
        paddingHorizontal: 30,
        paddingBottom: 150,
      }}>
      <View
        {...getTestId('View.e029ec0c-59ea-460b-a9b5-fc3b8643b7ca')}
        style={{
          flex: 1,
          paddingTop: 30,
        }}>
        <View {...getTestId('View.2b0b8f2c-9423-4045-aaa7-0a37239c8aa6')}>
          <Text
            {...getTestId('Text.777ab964-963a-49ca-b81c-785f88f6e461')}
            color={AppStylesV2.content_paragraph}
            size={6}
            weight={'bold'}>
            {t('sendMoney.transferDetails').toUpperCase()}
          </Text>
          <PageSpace
            {...getTestId('PageSpace.0b4009cc-3f0e-4b04-8b75-cc3763132caf')}
          />
          <LabelValue
            data={transferDetails}
            keyColor={AppStylesV2.content_heading}
          />
        </View>
        <View
          {...getTestId('View.3f75ed77-000d-4cfc-a6e5-bbb5186b5f1f')}
          style={{paddingTop: 30}}>
          <Text
            {...getTestId('Text.4c3f3b73-f8ed-4eb2-a0fd-9dd9933a80dd')}
            color={AppStylesV2.content_paragraph}
            size={6}
            weight={'bold'}>
            {t('sendMoney.amountDetails').toUpperCase()}
          </Text>
          <PageSpace
            {...getTestId('PageSpace.f06b0828-ea82-4f4a-a466-66b45d7cc1ec')}
          />
          <LabelValue
            data={amountDetails}
            keyColor={AppStylesV2.content_heading}
          />
        </View>
      </View>
      <PageSpace
        {...getTestId('PageSpace.264f3d42-6f90-406b-952c-3496a44c66c1')}
      />
      <PageSpace
        {...getTestId('PageSpace.f8c7662c-ab69-4a3a-aafc-49122bcfee53')}
      />
      <PageSpace
        {...getTestId('PageSpace.9061dc6b-91fd-494c-a924-ab8f5c4be1dd')}
      />
      <ConfirmSlider
        {...getTestId('ConfirmSlider.5d2688d0-625c-4aec-9560-c7cb809f62fd')}
        isDisabled={submitting}
        loading={submitting}
        onConfirm={onConfirm}
      />
    </PageContainer>
  );
};

export default SendMoneyToURPayProcessConfirmation;
