// @flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';

import {Loader} from 'src/components/Loader';
import OTP from 'src/components/OTPV2';
import Screen from 'src/features/sadad/components';

import useController from './useController';

const QRCashOutOTP = (): React.Node => {
  const {t} = useTranslation();
  const {onExecute, executing} = useController();

  return (
    <Screen withHeaderRightIcon headerText={t('VerificationCode.Header')}>
      <OTP
        onSubmit={onExecute}
        title={t('VerificationCode.Header')}
        message={t('VerificationCodeATM.Description1')}
      />
      <Loader visible={executing} />
    </Screen>
  );
};

export default QRCashOutOTP;
