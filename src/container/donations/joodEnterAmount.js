// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {useContext, useState} from 'react';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {
  ActivityIndicator,
  TouchableOpacity,
  View,
  Keyboard,
  KeyboardAvoidingView,
  TextInput,
  Platform,
} from 'react-native';
import Text from '../../components/TextV2';
import {Util} from 'urpay/utils';
import styles from '../topup.options/amtSection.style';
import Button from '../../components/ButtonV2';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch, useSelector} from 'react-redux';

import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {JoodInsuffcientBalance} from './joodInsuffeciantBalance';
import {AppHeader} from '../../components/AppHeaderV2';
import {useNavigation} from '@react-navigation/native';
import Alert from '../../components/Alert/Alert';
import TextV2 from '../../components/TextV2';
import {
  getUserAvailableBalance,
  getUserTierDetails,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const JoodEnterAmount = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const multiStepContext = useContext(MultiStepFlowContext);
  const navigate = useNavigation();
  const [amount, setAmount] = React.useState(multiStepContext?.feeData?.amount);
  const [submitting, setSubmitting] = React.useState(null);
  const [suggestedDonation, setSuggestedDonation] = React.useState();
  const [validationLength, setValidationLength] = React.useState(4);
  const {t, i18n} = useTranslation();
  const wallets = useSelector(getUserWallets);
  const availableBalance = useSelector(getUserAvailableBalance);
  const tierDetails = useSelector(getUserTierDetails);
  const dispatch = useDispatch();
  const modalRef = React.useRef();
  const inputRef = React.useRef(null);
  const [incorrectModal, setIncorrectModal] = React.useState(false);
  React.useEffect(() => {
    // setSuggestedDonation([10, 50, 100, 150]);

    if (multiStepContext.suggestedDonation) {
      let arr = multiStepContext.suggestedDonation.split(',');
      console.log(arr, 'arr:');
      setSuggestedDonation(arr);
    } else {
      setSuggestedDonation([10, 50, 100, 350]);
    }
  }, []);

  const onConfirm = async () => {
    if (amount > availableBalance) {
      modalRef.current.open();
      Keyboard.dismiss();
      return;
    }
    setSubmitting(true);
    try {
      const response = await API.API_Calls.Donations.JoodFundTransferValidation(
        {
          amount: {
            currency: 'SAR',
            value: Number(amount),
          },
          sourceWalletNumber: wallets[0].id,
          charityId: multiStepContext.charityId,
          donationType: multiStepContext.donationType,
        }
      );
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
        setSubmitting(false);
        return;
      }

      multiStepContext.setFeeData({
        amount: amount,
        data: response.body.fees[0],
      });
      multiStepContext.setActiveStep(1);
      setSubmitting(false);
    } catch (e) {
      setSubmitting(false);
      if (e.errorCode === 'E430055') {
        setIncorrectModal(true);
        return;
      }
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      return;
    }
  };

  const onAmountClicked = (incomingAmt) => {
    // if (amount == incomingAmt) {
    //   setAmount(null);
    //   return;
    // }
    setAmount(incomingAmt);
  };

  // This function will Transfrom Arabic to English
  const arabicToEnglishNumbers = (input) => {
    const ar = '٠١٢٣٤٥٦٧٨٩'.split('');
    const en = '0123456789'.split('');
    return input.replace(/[٠١٢٣٤٥٦٧٨٩]/g, (x) => en[ar.indexOf(x)]);
  };

  // here to format the value and remove the third decemial value
  const formatValue = (input) => {
    let val = input.replace(/([^0-9.]+)/, '').replace(/^(0|\.)/, '');
    const match = /(\d{0,7})[^.]*((?:\.\d{0,2})?)/.exec(val);
    return match[1] + match[2];
  };

  const validateValue = (value) => {
    if (multiStepContext.max && value > multiStepContext.max) {
      setIncorrectModal(true);
      return;
    }

    const englishValue = arabicToEnglishNumbers(value || '');
    const formattedValue = formatValue(englishValue);

    setAmount(formattedValue);
  };
  const update = () => {
    setAmount(null);
  };
  const goBack = () => {
    navigate.goBack();
  };

  return (
    <View
      {...getTestId('View.277cea95-5077-4302-a61a-224c0a492a50')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}>
      <AppHeader
        headerText={multiStepContext.title}
        leftIcon={{
          icon: 'ArrowLeft',
          action: goBack,
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            action: goBack,
          },
        ]}
        bgColor={AppStylesV2.background_default}
      />
      <View
        {...getTestId('View.59a36810-89fa-4603-bda3-99cea282e670')}
        style={{
          alignItems: 'center',
          flex: 1,
        }}>
        <Text
          {...getTestId('Text.16305bbb-4ab5-46df-86ab-8e80c95ded41')}
          color={AppStylesV2.content_paragraph}
          size={'12'}
          weight={'light'}
          style={{marginBottom: 8, marginTop: 24}}>
          {t('AddMoney.TopUp1.Title')}
        </Text>
        <View
          {...getTestId('View.3bf3f30e-6c7e-4386-9c0b-a29076f28f3e')}
          style={{
            // flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'row',
            marginBottom: 24,
          }}>
          <TextInput
            {...getTestId('TextInput.43166420-de3f-40cd-8e7f-e0b3adcdea49')}
            ref={inputRef}
            placeholder={'0.00'}
            type={'number'}
            autoFocus={true}
            keyboardType={'numeric'}
            // maxLength={multiStepContext.max?.toString()?.length + 1}
            value={amount ?? multiStepContext?.feeData?.amount}
            blurOnSubmit={true}
            name={'amount'}
            onChangeText={(val) => validateValue(val)}
            style={[
              style.inputField,
              {
                color: AppStylesV2.content_heading,
                fontSize: 46,
                fontWeight: '400',
              },
            ]}
            placeholderTextColor={AppStylesV2.content_paragraph}
          />
          <Text
            {...getTestId('Text.a780be9c-a867-4bd1-978f-7b6b0289681e')}
            size={'46'}
            weight={'light'}
            style={{marginLeft: 5}}
            color={
              amount || multiStepContext?.feeData?.amount
                ? AppStylesV2.content_heading
                : AppStylesV2.content_paragraph
            }>
            {t('general.sar')}
          </Text>
        </View>
      </View>
      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.8c61e080-0d7a-4062-b7a3-dec31801caad'
        )}
        behavior={'padding'}
        keyboardVerticalOffset={Platform.select({
          ios: Util.Functions.GetDeviceDimensions().height * 0.003,
          android: Util.Functions.GetDeviceDimensions().height * 0.05,
        })}
        style={{width: '100%'}}>
        <View
          {...getTestId('View.15374e25-8856-400b-9abc-7995b4079efe')}
          style={{paddingHorizontal: AppStylesV2.page_padding}}>
          <>
            {submitting ? (
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.76b94098-4808-4d1a-a9f0-37c9e1c53f34'
                )}
              />
            ) : (
              <Button
                label={t('ReqMoney.AddMoney3.PrimaryButton')}
                action={onConfirm}
                disabled={!amount || Number(amount) < multiStepContext.min}
                type={'primary'}
                containerStyle={{width: '100%', marginBottom: 15}}
              />
            )}
          </>
          <View
            {...getTestId('View.d7659e17-8db5-412c-ad32-c4c845b40776')}
            style={{
              flexDirection: 'row',
              height: 70,
              width: '100%',
            }}>
            {suggestedDonation?.map((elm, index) => {
              return (
                <TouchableOpacity
                  {...getTestId(
                    'TouchableOpacity.2f53e169-070c-47d9-97e7-e182d4677c20.' +
                      index
                  )}
                  style={{
                    flex: 1,
                    backgroundColor: AppStylesV2.button_secondary,
                    paddingVertical: 10,
                    borderRadius: 16,
                    margin: 5,
                    marginBottom: 20,
                    alignContent: 'center',
                    justifyContent: 'center',
                  }}
                  onPress={() => onAmountClicked(elm)}>
                  <View
                    {...getTestId(
                      'View.1ce05ea0-fceb-4c19-8e03-e26d5818c01c.' + index
                    )}>
                    <Text
                      {...getTestId(
                        'Text.400f4326-eec1-493e-9be3-9c1da2c2cd9d.' + index
                      )}
                      align={'center'}
                      color={AppStylesV2.primary}
                      weight="bold"
                      size={'14'}>
                      {`${elm}`}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </KeyboardAvoidingView>
      <SliderModalV2
        {...getTestId('SliderModalV2.65d57004-aef2-4f6c-8f8d-0f8e9ba32fee')}
        ref={modalRef}
        // onClose={() => multiStepContext.setIsOpen(false)}
        snapPoint={500}
        headerLineColor={AppStylesV2.new_background_color_42}
        headerLineWidth={80}>
        <JoodInsuffcientBalance
          {...getTestId(
            'JoodInsuffcientBalance.67f7af19-2b4d-493f-a816-59ccc2222c5b'
          )}
          setActiveStep={multiStepContext.setActiveStep}
          modalRef={modalRef}
          keyBoardOpenRef={inputRef}
          // setIsOpen={multiStepContext.setIsOpen}
        />
      </SliderModalV2>
      <Alert
        {...getTestId('Alert.74f700e9-a4d6-4c05-8c08-d577948ac8f5')}
        title={t('Donations.IncorrectAmount.Title')}
        visible={incorrectModal}
        isOneButton={true}
        withTitleBorder={false}
        modalPadding={15}
        onClose={() => {
          setIncorrectModal(false);
        }}
        iconTitle={'Danger'}
        titleComponent={
          <TextV2
            {...getTestId('TextV2.cf4165f9-b361-4a94-99fc-9a9ad88dec66')}
            size={24}
            weight={'regular'}>
            {t('Donations.IncorrectAmount.Title')}
          </TextV2>
        }
        button2Text={t('EditAmount.Button')}>
        <TextV2
          {...getTestId('TextV2.e6ff1ace-9d67-43a9-81a8-99e5c23cba1f')}
          size={16}
          weight={'regular'}
          color={AppStylesV2.content_paragraph}>
          {t('Sadad.InsufficientBalance3.Description', {
            value1: multiStepContext.min,
            value2: multiStepContext.max,
          })}
        </TextV2>
      </Alert>
    </View>
  );
};
