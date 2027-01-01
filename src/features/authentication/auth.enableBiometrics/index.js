// @flow

import getTestId from 'src/util/getTestId';
import React, {useState, useEffect, useCallback} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';

import {Pages_StepPage} from 'urpay/components';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'src/redux/redux.actions';
import {getLoginPasscode, getUserConsumerId} from 'src/redux/redux.selectors';

type Props = {};

export const Auth_EnableBiometrics = (props: Props) => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const userConsumerId = useSelector(getUserConsumerId);
  const loginPasscode = useSelector(getLoginPasscode);
  const [enablingBio, setEnablingBio] = useState(false);
  const [isFaceIdSupported, setIsFaceIdSupported] = useState(false);

  useEffect(() => {
    Util.Functions.IsFaceIdSupported().then((isEnabled) => {
      setIsFaceIdSupported(isEnabled);
    });
  }, []);

  const skip = useCallback(async () => {
    try {
      props.navigation.push('Auth_EnableNotification');
    } catch (e) {
      console.error(e);
    }
  }, []);

  const enableBio = useCallback(async () => {
    //enable bio
    try {
      setEnablingBio(true);
      const consumerId = userConsumerId;
      const passcode = loginPasscode;
      //enable biometric
      await Util.Functions.EnabledBio(consumerId, passcode);
      setEnablingBio(false);
      props.navigation.push('Auth_EnableNotification');
    } catch (e) {
      console.error(e);
      setEnablingBio(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), e));
    }
  }, []);
  return (
    <Pages_StepPage
      {...getTestId('Pages_StepPage.fdec4b20-d7b8-4626-ae9d-4111518084ff')}
      headerIcon={'Verification'}
      icon={
        isFaceIdSupported && Util.Functions.IsIOS()
          ? 'Animation_FaceId'
          : 'Animation_Fingerprint'
      }
      withSkip={true}
      skipText={t('general.skip')}
      close={skip}
      title={
        isFaceIdSupported && Util.Functions.IsIOS()
          ? t('general.enableBiometricFaceId')
          : t('general.enableBiometricFingerPrint')
      }
      description={t('general.messages.2')}
      actions={[
        {
          label: t('general.enable'),
          type: 'primary',
          loading: enablingBio,
          disabled: enablingBio,
          style: {},
          action: enableBio,
        },
      ]}
    />
  );
};
