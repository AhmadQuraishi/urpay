// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useRef} from 'react';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Field} from 'formik';
import {useTranslation} from 'react-i18next';
import API from '../../api';

import {SetToast} from 'urpay/redux/redux.actions';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import Button from '../../components/ButtonV2';
import InputField from '../../components/inputFields/TextInputField';
import {Util} from 'urpay/utils';
import OTP from '../../components/OTP';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {SendMoneyToURPayIVRModal} from '../sendMoney/sendMoneyToURPayIVRModal';
import {useRoute} from '@react-navigation/native';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  id: string,
  type: 'approve' | 'reject' | 'cancel',
  onClose: () => void,
  refresh: () => void,
};
export const ManageRequest = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const userMobile = useSelector(getUserMobile);
  const userWallets = useSelector(getUserWallets);

  const {height} = React.useRef(Util.Functions.GetDeviceDimensions()).current;
  const dispatch = useDispatch();
  const modalRef = React.useRef();
  const IVRRef = useRef();

  const lastFourDigit = userMobile.substr(userMobile.length - 4);
  const otpRef = React.useRef();
  const [isSubmittingOTP, setIsSubmittingOTP] = React.useState(false);
  const [comments, setComments] = React.useState('');
  const routeParams = useRoute()?.params;

  React.useEffect(() => {}, []);
  const IVROpen = () => {
    IVRRef.current.open('top');
  };
  const onSubmit = React.useCallback(async (values) => {
    setComments(values.comment);
    if (props.type === 'approve') {
      await sendOTO();
      return;
    }
    const comment = values.comment;
    try {
      const response = await API.API_Calls.MoneyRequest.moneyRequestUpdate({
        moneyRequestId: props.id,
        moneyRequestUpdateDetails: {
          action: getActionType(),
          sourceWalletNumber: userWallets[0].id,
          receiverComments: comment,
        },
      });
      if (response.withError === true) {
        if (response.errorCode === 'E430191') {
          IVRRef.current.open('Top');
        } else {
          dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger', false)
          );
        }
      } else {
        dispatch(SetToast(getSuccessMessage(), 'success'));
        props.onClose();
        props.refresh();
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger', false));
    }
  }, []);

  const getSuccessMessage = () => {
    if (props.type === 'approve') {
      return t('requests.messages.1');
    } else if (props.type === 'reject') {
      return t('requests.messages.2');
    } else {
      return t('requests.messages.3');
    }
  };

  const getActionType = (): string => {
    if (props.type === 'approve') {
      return API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.APPROVE;
    } else if (props.type === 'reject') {
      return API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.REJECT;
    } else {
      return API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.CANCEL;
    }
  };

  /**
   * Render modal title based on the request type
   * @returns {string}
   */
  const titleRender = () => {
    if (props.type === 'approve') {
      return t('requests.approve');
    } else if (props.type === 'reject') {
      return t('requests.reject');
    } else {
      return t('requests.cancel');
    }
  };

  const sendOTO = async () => {
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.MONEY_REQUEST_ACCEPTANCE,
        params: {
          sourceWalletNumber: userWallets[0].id,
          moneyRequestId: props.id,
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      otpRef.current = response.body.OTPReference;
      modalRef.current.open('top');
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  const resendOTP = async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.MONEY_REQUEST_ACCEPTANCE,
        otpRef: otpRef.current,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      otpRef.current = response.body.reference;
      dispatch(SetToast(t('authentication.messages.16'), 'success'));
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  const submitOTP = async (otp: string) => {
    setIsSubmittingOTP(true);
    try {
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.MONEY_REQUEST_ACCEPTANCE,
        params: {
          sourceWalletNumber: userWallets[0].id,
          moneyRequestId: props.id,
        },
      });
      if (response.withError === true) {
        // if (response.errorCode === 'E430057') {
        //   setForceResend(true);
        //   dispatch(SetToast(t('authentication.messages.16'), 'success'));
        // } else {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        // }
        setIsSubmittingOTP(false);
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});
    } catch (e) {
      // console.error(e)
      // if (e.errorCode === 'E430057') {
      //   setForceResend(true);
      //   dispatch(SetToast(t('authentication.messages.16'), 'success'));
      // } else {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      // }
      setIsSubmittingOTP(false);
      return Promise.reject();
    }
    setIsSubmittingOTP(false);
    modalRef.current.close();
    try {
      const response = await API.API_Calls.MoneyRequest.moneyRequestUpdate({
        moneyRequestId: props.id,
        moneyRequestUpdateDetails: {
          action: getActionType(),
          sourceWalletNumber: userWallets[0].id,
          receiverComments: comments,
        },
      });
      if (response.withError === true) {
        if (response.errorCode === 'E430191') {
          IVROpen();
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }

        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        // IVROpen();
        dispatch(SetToast(getSuccessMessage(), 'success'));
        props.onClose();
        props.refresh();
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  return (
    <>
      <Form
        {...getTestId('Form.56b309af-f43c-4b5a-8f08-1f66dec5dadf')}
        initialValues={{comment: ''}}
        validateSchema={Util.FormValidations.requestMoney}
        onSubmit={onSubmit}>
        {({handleSubmit, isSubmitting, resetForm}) => (
          <FormBody
            {...getTestId('FormBody.2386ad02-a709-4418-b0da-61f9af909cd7')}
            backgroundColor={AppStylesV2.background_light}
            handleKeyboard={true}>
            <View
              {...getTestId('View.114979bd-e4a1-452e-949f-5c300c58f453')}
              style={{backgroundColor: AppStylesV2.background_light}}>
              <Field
                {...getTestId('Field.fa6b7523-afab-4e0f-941b-9d5dc9a47f67')}
                name={'comment'}
                component={InputField}
                keyboardType={'default'}
                multiline={true}
                numberOfLines={5}
                maxLength={200}
                label={t('requests.comment')}
                placeholder={t('requests.pleaseEnter')}
                style={{marginBottom: 20}}
                inputFieldStyle={{height: 100}}
              />
              <View
                {...getTestId('View.2d61ff7a-60bd-4ebf-ab70-400b487caecb')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  marginTop: 20,
                }}>
                <Button
                  label={titleRender()}
                  action={handleSubmit}
                  shape={'round'}
                  type={'primary'}
                  loading={isSubmitting}
                  containerStyle={{flex: 1, marginLeft: 5}}
                />
              </View>
            </View>
            <View
              {...getTestId('View.1ec1c20a-f47d-4b11-bfac-fa2fedc69431')}
              flex={1}
            />
          </FormBody>
        )}
      </Form>
      <SliderModalV2
        {...getTestId('SliderModalV2.13369590-2a48-4d07-8230-e329065c10a4')}
        ref={modalRef}>
        <OTP
          {...getTestId('OTP.09cadeb4-cb7c-47f1-8921-55dc52f4a8cf')}
          autoFocus={true}
          submitting={isSubmittingOTP}
          onSubmit={submitOTP}
          resendAction={resendOTP}
          title={t('authentication.verificationCode')}
          message={t('authentication.messages.3') + ' 05XXXX' + lastFourDigit}
          // forceResend={forceResend}
          // setForceResend={setForceResend}
          close={() => {}}
          isPage={false}
        />
      </SliderModalV2>
      <SendMoneyToURPayIVRModal
        {...getTestId(
          'SendMoneyToURPayIVRModal.0ed0d15a-3bd5-4bcb-8142-d6c58acf30de'
        )}
        ref={IVRRef}
        close={() => {
          props.onClose();
          props.refresh();
        }}
        data={{
          image: routeParams?.image,
          name: routeParams?.name,
          amount: routeParams?.amount,
        }}
      />
    </>
  );
};
