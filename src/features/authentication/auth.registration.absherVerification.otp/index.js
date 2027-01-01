// @flow

import getTestId from 'src/util/getTestId';
import * as React from 'react';
import {View, Modal} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import OTP from '../../../components/OTP';
import {SliderModal} from '../../../components/SliderModal';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'src/redux/redux.actions';
import {
  getAbsherOTPEcho,
  getAbsherOTPRef,
  getUserConsumerId,
} from 'src/redux/redux.selectors';

type Props = {
  navigation: any,
};
export const Registration_AbsherVerification_OTP = (props: Props) => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [showModel, setShowModel] = React.useState(true);
  const absherOTPRef = useSelector(getAbsherOTPRef);
  const absherOTPEcho = useSelector(getAbsherOTPEcho);
  const userConsumerId = useSelector(getUserConsumerId);
  const [submitting, setSubmitting] = React.useState(false);
  const otpCounter = React.useRef(0);
  const close = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  const onSubmit = React.useCallback(async (otp: string) => {
    try {
      setSubmitting(true);
      const response =
        await API.API_Calls.Authentication.confirmAbsherConsumerVerification({
          otpValue: otp,
          otpEcho: absherOTPEcho,
          otpReference: absherOTPRef,
          consumerId: userConsumerId,
        });
      if (response.withError === true) {
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        if (otpCounter.current < 2) {
          otpCounter.current = otpCounter.current + 1;
        } else {
          onValidationField();
        }
        return;
      } else {
        setSubmitting(false);
        setShowModel(false);
        props.route.params.onClose(true);
      }
    } catch (e) {
      setSubmitting(false);
      if (otpCounter.current < 2) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'), e);
        otpCounter.current = otpCounter.current + 1;
      } else {
        onValidationField();
      }
    }
  }, []);

  const onValidationField = () => {
    setTimeout(() => {
      Util.Functions.Alert(
        'Exceeded The limit',
        'you have exceeded the OTP Limit but do not worry you will be moved to yqeen',
        '33',
        'ok',
        false,
        async (id, isSuccess) => {
          if (isSuccess) {
            close();
            props.route.params.onClose(false, true);
          }
        }
      );
    }, 200);
  };
  return (
    <SliderModal
      {...getTestId('SliderModal.29676c13-9d28-46ea-9cc3-b22614d6b20d')}
      heightSizes={[Util.Functions.GetDeviceDimensions().height]}
      selectedHeightIndex={1}
      visible={showModel}
      animationType={'slide'}
      isModal={false}>
      <View
        {...getTestId('View.a1d15148-ab9f-49b3-bcb0-33bc85a1c573')}
        style={{flex: 1}}>
        <OTP
          {...getTestId('OTP.b29e51d0-6bde-4924-bbdc-a2ecac2fa8e8')}
          close={close}
          onSubmit={onSubmit}
          title={t('authentication.absherVerification')}
          message={t('authentication.messages.3')}
          submitting={submitting}
        />
      </View>
    </SliderModal>
  );
};
