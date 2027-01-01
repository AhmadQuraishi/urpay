// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useCallback, useState} from 'react';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import {
  SliderModalTitle,
  SliderModalV2,
} from '../../components/SliderModalV2/sliderModalV2';
import {
  MultiStepFlow,
  MultiStepFlowContext,
} from '../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../components/PageContainer';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import Button from '../../components/ButtonV2';
import LabelValue from '../../components/LabelValue/labelValue';
import {useTranslation} from 'react-i18next';
import {DirectTOpUPOtp} from './directTopUPOTP';
import moment from 'moment';
import Text from '../../components/Text';
import styles from '../expensesAddExpense/style';
import {ProgressBar} from '../../components/ProgressBar';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {CostumeKeyboard} from '../../components/CostumKeyboard';
import type {FamilyMemberType} from '../../api/family.types';
import {PageSpace} from '../../components/PageSpace/pageSpace';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getUserMobile,
  getUserOutgoingMonthlyLimit,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import _ from 'lodash';
import {useFocusEffect} from '@react-navigation/core';
import {useLimitConsumption} from '../../hooks/useLimitConsumption';
import {Loader} from '../../components/Loader/Loader.tsx';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';

export type DirectTopUPSliderContext = {
  activeStepSetter: (num: number) => void,
  setAmount: (newAmount: number) => void,
  getAmount: () => AmountType,
  validate: Promise<void>,
  execute: Promise<void>,
  generateOTP: Promise<void>,
  member: FamilyMemberType,
  setDateTimeRef: (date: string) => {},
};
type AmountType = {
  originalAmount: number,
  fees: number,
  vat: number,
  total: number,
};
type Props = {
  member: FamilyMemberType,
  refreshAction: () => void,
};
export const DirectTopUPSlider = React.forwardRef((props: Props, ref) => {
  const dispatch = useDispatch();

  const userWallets = useSelector(getUserWallets);
  const userMobile = useSelector(getUserMobile);

  const [activeStep, setActiveStep] = React.useState(0);

  const dateTimeRef = React.useRef(
    moment(new Date()).locale('en').format('YYYY-MM-DD hh:mm:ss').toString()
  );
  const otpRef = React.useRef();
  const amount: {current: AmountType} = React.useRef<AmountType>({
    originalAmount: 0,
    fees: 0,
    vat: 0,
    total: 0,
  });
  const requireUpdate = React.useRef(false);
  const activeStepSetter = (num: number) => {
    setActiveStep(num);
  };
  const getAmount = () => {
    return amount.current;
  };
  const setAmount = (newAmount: string) => {
    amount.current = newAmount;
  };
  const setDateTimeRef = (date: string) => {
    dateTimeRef.current = date;
  };

  const validate = async (originalAmount) => {
    try {
      const response = await API.API_Calls.Family.familyTopupValidate({
        value: Number(originalAmount),
        currency: 'SAR',
        familyHeadWalletNumber: userWallets[0].id,
        familyMemberWalletNumber: props.member.wallets[0].walletNumber,
        transactionRequestType: 'FAMILY_TOPUP',
      });
      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }

      amount.current = {
        originalAmount: Number(originalAmount),
        fees: Number(response?.fees[0]?.feeAmount.value),
        vat: Number(response?.fees[0]?.vatAmount.value),
        total:
          Number(originalAmount) +
          Number(response?.fees[0]?.feeAmount.value) +
          Number(response?.fees[0]?.vatAmount.value),
      };
      setActiveStep(1);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      console.error(e);
    }
  };

  const execute = async () => {
    try {
      const response = await API.API_Calls.Family.familyTopupExecute({
        value: Number(amount.current?.originalAmount),
        currency: 'SAR',
        familyHeadWalletNumber: userWallets[0].id,
        familyMemberWalletNumber: props.member.wallets[0].walletNumber,
      });
      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }
      requireUpdate.current = true;
      setActiveStep(3);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      console.error(e);
    }
  };

  const generateOTP = async () => {
    try {
      dateTimeRef.current = moment(new Date())
        .locale('en')
        .format('YYYY-MM-DD hh:mm:ss')
        .toString();
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.PARENT_DIRECT_TOPUP,
        params: {
          sourceWalletNumber: userWallets[0].id,
          AMOUNT: amount.current.total?.toString(),
          DATE_TIME: dateTimeRef.current,
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
      otpRef.current = response.body.OTPReference;
      API.setHeaderData({otpToken: response.body.OTPToken});
      setActiveStep(2);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const close = () => {
    return ref.current.close();
  };
  const onClose = () => {
    props.onClose?.();
    if (requireUpdate.current) {
      props.refreshAction();
      requireUpdate.current = false;
    }
    setActiveStep(0);
    amount.current = {
      originalAmount: 0,
      fees: 0,
      vat: 0,
      total: 0,
    };
  };
  return (
    <View {...getTestId('View.2c8db4b5-e627-4be6-a4ef-1aa2601a40ee')}>
      <SliderModalV2
        {...getTestId('SliderModalV2.5656e45c-6b94-4ea6-ad47-2d0180c70f5e')}
        onClose={onClose}
        footerComponent={() => (
          <Footer
            {...getTestId('Footer.ee224b46-b90d-4155-ae91-355ea289ef59')}
            close={close}
            activeStep={activeStep}
            execute={generateOTP}
            validate={validate}
          />
        )}
        ref={ref}>
        <MultiStepFlow
          {...getTestId('MultiStepFlow.bb508c49-9ef2-41a7-80f6-d6a95f7f4418')}
          activeStep={activeStep}
          states={{
            activeStepSetter: activeStepSetter,
            getAmount: getAmount,
            setAmount: setAmount,
            execute: execute,
            validate: validate,
            member: props.member,
            generateOTP: generateOTP,
          }}>
          <EnterAmount
            {...getTestId('EnterAmount.e9ee9cb3-9e5a-4ad0-90e9-d2d2f060bf56')}
          />
          <ConfirmPage
            {...getTestId('ConfirmPage.fbf24443-0045-4561-a852-99d328ff64e1')}
          />
          <DirectTOpUPOtp
            {...getTestId(
              'DirectTOpUPOtp.b6256599-8ce9-475f-b0ae-8532e9c0ffca'
            )}
            otpRef={otpRef}
            dateTime={dateTimeRef}
            amount={amount}
          />
          <Result
            {...getTestId('Result.bdd6cf05-7762-427a-8273-9c6500be3c7e')}
          />
        </MultiStepFlow>
      </SliderModalV2>
    </View>
  );
});

const EnterAmount = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const outgoingMonthlyLimit = useSelector(getUserOutgoingMonthlyLimit);
  const userWallets = useSelector(getUserWallets);

  const multiStepContext: DirectTopUPSliderContext =
    React.useContext(MultiStepFlowContext);
  const {t, i18n} = useTranslation();
  const [amount, setAmount] = React.useState(0);
  const inputRef = React.useRef();
  const [submitting, setSubmitting] = React.useState(false);
  const costumeKeyboardRef = React.useRef();
  const dispatch = useDispatch();
  const {limit, getConsumption, consumptionLoading} = useLimitConsumption();

  useFocusEffect(
    useCallback(() => {
      getConsumption(userWallets[0].id, 'OUTGOING').then();
    }, [userWallets[0].id])
  );

  const onConfirm = () => {
    setSubmitting(true);
    multiStepContext.validate(amount);

    setSubmitting(false);
  };

  const onInputChange = (value) => {
    setAmount(value);
  };

  const validateAmount = () => {
    if (Number(amount) <= 0 || amount === undefined || amount === '') {
      return;
    } else {
      onConfirm();
    }
  };

  if (consumptionLoading) {
    return <Loader visible />;
  }

  return (
    <View
      {...getTestId('View.8a853738-cc5c-47ed-8171-73578191bc6a')}
      style={{
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
      <SliderModalTitle
        {...getTestId('SliderModalTitle.f73797f9-e97d-4241-95c8-de3c02682356')}
        title={t('family.directTopupEnterAmount')}
      />

      <View
        {...getTestId('View.1f916caf-2c9e-4fff-9876-0e54bb3101f8')}
        style={{
          flex: 1,
          alignItems: 'flex-start',
          flexDirection: 'row',
          marginBottom: 25,
        }}>
        <Text
          {...getTestId('Text.7b40e5b2-d628-4f15-8c25-2ee9e3a710e6')}
          weight={'bold'}
          size={40}
          style={{marginRight: 3}}
          color={
            Number.isNaN(Number(amount)) || Number(amount) === 0
              ? AppStylesV2.border_default
              : AppStylesV2.content_heading
          }>
          {Number.isNaN(Number(amount)) || Number(amount) === 0
            ? Util.Functions.MoneyFormat(amount)
            : amount}
        </Text>

        <Text
          {...getTestId('Text.3670248c-a7d5-467f-b777-bf92544d90b8')}
          size={7}
          weight={'bold'}
          color={AppStylesV2.content_paragraph}
          style={style.currencyLabel2}>
          {t('general.sar')}
        </Text>
      </View>

      <View
        {...getTestId('View.051caf6a-15cb-4656-b300-ff0ce2094156')}
        style={{
          width: '100%',
          alignItems: 'center',
        }}>
        <View
          {...getTestId('View.bfe9f17a-264f-4c25-a724-66e8432eac2e')}
          style={{
            marginHorizontal: 10,
            width: '90%',
            marginBottom: 20,
          }}>
          {limit.percent !== null ? (
            <>
              <View
                {...getTestId('View.746218e3-449f-4edb-8790-4746af4ec1dc')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 5,
                }}>
                <View
                  {...getTestId('View.b4b5431e-6889-48a8-81fb-e711fbdefc38')}>
                  <Text
                    {...getTestId('Text.8309592e-e63c-4b18-a2a3-f0e3e01616da')}
                    weight={'regular'}
                    color={AppStylesV2.content_paragraph}
                    align={'left'}>
                    {t('topUp.remainingLimit')}
                  </Text>
                  <Text
                    {...getTestId('Text.c555dcd2-2fb8-4e46-857c-f285070f139a')}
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
                  {...getTestId('View.39ec608f-15b0-42fe-8cce-24ca0526a98b')}>
                  <Text
                    {...getTestId('Text.cb789365-80fd-42fe-b885-0d62b244d431')}
                    weight={'regular'}
                    color={AppStylesV2.content_paragraph}
                    align={'right'}>
                    {t('topUp.monthlyTopUpLimit')}
                  </Text>
                  <Text
                    {...getTestId('Text.18acec7e-0dd6-4f19-86a6-c09c17770cd9')}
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
                'ActivityIndicator.ef1d8417-8f43-47b8-b13e-d6d0f87fb4d3'
              )}
              size={'small'}
            />
          )}
        </View>
        <View
          {...getTestId('View.44b7d20f-2826-43a4-b4e8-a2b2bc4d2e6e')}
          style={{
            width: '100%',
            alignItems: 'center',
          }}>
          <CostumeKeyboard
            {...getTestId(
              'CostumeKeyboard.f9004de3-2fff-4fe0-a2cc-ad05f274b27e'
            )}
            ref={costumeKeyboardRef}
            onTextChange={onInputChange}
            withDot={true}
            maxLength={6}
          />
          <Button
            label={t('splitBill.next')}
            action={validateAmount}
            style={{width: getScreenWidth(90)}}
            disabled={submitting || !Number.parseFloat(amount)}
            loading={submitting}
          />
        </View>
      </View>
    </View>
  );
};
const EnterOTP = (props) => {
  return <View {...getTestId('View.7a9cf3fb-c6e0-466e-a2d4-c0527b8601af')} />;
};

const ConfirmPage = () => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const directTopUPSliderContext: DirectTopUPSliderContext =
    React.useContext(MultiStepFlowContext);
  const total =
    directTopUPSliderContext.getAmount().originalAmount +
    directTopUPSliderContext.getAmount().fees +
    directTopUPSliderContext.getAmount().vat;
  const data = [
    {
      label: t('family.amount'),
      value: Util.Functions.MoneyFormat(
        directTopUPSliderContext.getAmount().originalAmount
      ),
      currency: 'SAR',
      type: 'amount',
      bold: true,
    },
    {label: 'line', value: '', bold: false},
    {
      label: t('family.fees'),
      value: Util.Functions.MoneyFormat(
        directTopUPSliderContext.getAmount().fees
      ),
      currency: 'SAR',
      type: 'amount',
      bold: true,
    },
    {label: 'line', value: '', bold: false},
    {
      label: t('family.vat'),
      value: Util.Functions.MoneyFormat(
        directTopUPSliderContext.getAmount().vat
      ),
      currency: 'SAR',
      type: 'amount',
      bold: true,
    },
    ,
    {label: 'line', value: '', bold: false},

    {
      label: t('family.total'),
      value: Util.Functions.MoneyFormat(total),
      currency: 'SAR',
      type: 'amount',
      bold: true,
    },
  ];
  return (
    <View {...getTestId('View.b963a1ac-1c67-48a6-aa60-c474fc8eac02')}>
      <SliderModalTitle
        {...getTestId('SliderModalTitle.7903d492-1c39-48c1-8e83-4a8479eda57b')}
        title={t('family.confirmTopUP')}
        icon={{
          name: 'Back',
          onPress: () => directTopUPSliderContext.activeStepSetter(0),
          size: 15,
          color: AppStylesV2.secondary_yellow,
        }}
        subTitle={t('family.messages.confirmMessage')}
      />
      <PageSpace
        {...getTestId('PageSpace.46cb814d-5ec9-45a3-9675-1a10e06252c4')}
        size={AppStylesV2.page_padding * 4}
      />
      <PageContainer
        {...getTestId('PageContainer.ead8360e-c932-405b-95e4-3debd6644926')}>
        <LabelValue data={data} />
      </PageContainer>
    </View>
  );
};

const Result = (props) => {
  const {t, i18n} = useTranslation();
  const directTopUPSliderContext: DirectTopUPSliderContext =
    React.useContext(MultiStepFlowContext);
  const returnedMessage = () => {
    return t('family.messages.topupSuccess', {
      name: languageUtil.translate({
        ar: directTopUPSliderContext.member.nameAr.firstName,
        en: directTopUPSliderContext.member.nameEn.firstName,
      }),
      amount: directTopUPSliderContext.getAmount().originalAmount,
    });
  };
  return (
    <View
      {...getTestId('View.de243025-fa0c-4c6a-88db-3e024a7930e9')}
      style={{justifyContent: 'center', alignItems: 'center', flex: 1}}>
      <SuccessNewContainer
        {...getTestId(
          'SuccessNewContainer.eb2f186c-63c4-43f0-825a-558ed92e323b'
        )}
        message={returnedMessage()}
        title={t('family.thankYou')}>
        <PageSpace
          {...getTestId('PageSpace.5d0b1cbc-87a6-47e9-b399-b5daffa97de3')}
        />
      </SuccessNewContainer>
    </View>
  );
};

type FooterPropsType = {
  activeStep: number,
  execute: () => void,
  close: () => void,
};
const Footer = (props: FooterPropsType) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  if (props.activeStep === 0) {
    return null;
  }
  if (props.activeStep === 1) {
    return (
      <View
        {...getTestId('View.692b0dfb-118e-463b-9a2e-1f237e5d8cc4')}
        style={{
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <Button
          type={'primary'}
          label={t('family.confirm')}
          style={{marginBottom: 20}}
          action={() => {
            props.execute();
          }}
        />
      </View>
    );
  }

  if (props.activeStep === 2) {
    return null;
  }
  return (
    <View
      {...getTestId('View.e8b097ae-b405-44dc-a114-808e205dfde3')}
      style={{
        paddingHorizontal: AppStylesV2.page_padding,
      }}>
      <Button
        type={'primary'}
        label={t('family.done')}
        style={{marginBottom: 20}}
        action={() => {
          props.close();
        }}
      />
    </View>
  );
};
