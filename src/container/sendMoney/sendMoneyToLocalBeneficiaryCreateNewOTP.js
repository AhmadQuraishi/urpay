// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import OTP from '../../components/OTP';
import Text from '../../components/Text';
import {SendMoneyToLocalBeneficiaryCreateNewNewContextType} from './sendMoneyToLocalBeneficiaryCreateNew';
import {Loader} from '../../components/Loader';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};

export const SendMoneyToLocalBeneficiaryCreateNewOTP = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const userMobile = useSelector(getUserMobile);

  const [forceResend, setForceResend] = React.useState(false);
  const multiStepContext: SendMoneyToLocalBeneficiaryCreateNewNewContextType =
    React.useContext(MultiStepFlowContext);
  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);
  const otpRef = React.useRef<string>('');

  React.useEffect(() => {
    onConfirm().then();
  }, []);

  const getPhoneNumber = () => {
    return ' 05XXXX' + userMobile.substring(9);
  };

  const onConfirm = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
      });
      setLoading(false);
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      otpRef.current = response.body.OTPReference;
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const onOTPSubmit = async (otp) => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
      });
      setLoading(false);
      if (response.withError === true) {
        if (response.errorCode === 'E430057') {
          setForceResend(true);
          dispatch(SetToast(t('authentication.messages.16'), 'success', false));
        } else {
          dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger', false)
          );
        }
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});
    } catch (e) {
      setLoading(false);
      console.error(e);
      if (e.errorCode === 'E430057') {
        setForceResend(true);
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setLoading(false);
      return Promise.reject();
    }

    try {
      const response = await API.API_Calls.Beneficiaries.createBeneficiary({
        beneficiary: {
          accountHolderName:
            multiStepContext.values.dataToSend.accountHolderName,
          bankId: multiStepContext.values.dataToSend.bankId,
          iban: multiStepContext.values.dataToSend.iban,
          nickName: multiStepContext.values.dataToSend.nickName,
          relationship: multiStepContext.values.dataToSend.relationship,
          otherRelationship: multiStepContext.values.dataToSend
            .otherRelationship
            ? multiStepContext.values.dataToSend.otherRelationship
            : undefined,
          isLocal: true,
        },
      });
      setLoading(false);
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      multiStepContext.setFormValues({
        txnId: response.body.id,
        beneficiaryId: response.body.id,
      });
      multiStepContext.setActiveStep(3);
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const setForceResendState = (forceResend) => {
    setForceResend(forceResend);
  };

  const resendAction = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View {...getTestId('View.9e9d8445-7bff-4fd9-b553-97dc53f5ce17')}>
      <View
        {...getTestId('View.4e24ce68-517c-4292-831a-f7b0572fe1c8')}
        style={{
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text
          {...getTestId('Text.4724d036-5fd7-46ff-b7a3-fc316ccb1589')}
          size={20}
          weight={'bold'}
          style={{}}>
          {t('authentication.verificationCode')}
        </Text>
        <View
          {...getTestId('View.a7fea201-9fe7-473c-99b9-444ea5aa5366')}
          style={{
            marginHorizontal: 40,
          }}>
          <Text
            {...getTestId('Text.e4b67585-b1be-49b9-8968-4803aaed8647')}
            size={10}
            color={AppStylesV2.content_paragraph}
            style={{textAlign: 'center'}}>
            {t('authentication.messages.3')}
            {getPhoneNumber()}
          </Text>
        </View>
      </View>
      <OTP
        {...getTestId('OTP.e14878b1-d2d6-4ca2-be57-f4e0a74e6b0b')}
        autoFocus={true}
        onSubmit={onOTPSubmit}
        resendAction={resendAction}
        forceResend={forceResend}
        setForceResend={setForceResendState}
        close={() => {}}
        isPage={false}
      />
      <Loader
        {...getTestId('Loader.1679cdd8-a706-490d-9087-ceb7a2b14a33')}
        visible={loading}
      />
    </View>
  );
};
