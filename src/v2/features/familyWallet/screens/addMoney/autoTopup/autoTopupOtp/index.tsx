import React from 'react';
import {t} from 'i18next';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';

const AutoTopupOTP = () => {
  const {onSubmit, onRetry, isLoading, lastFourDigit} = useController();
  const viewStyle = useStyle(styles);
  return (
    <ScreenWithVerificationCode
      headerProps={{
        closeIndicator: 'BOTH',
        headerLabel: {
          key: 'VerificationCode.Title',
        },
        subTitleLabel:
          t('VerificationCode.Description1') + ' 05XXXX' + lastFourDigit,
      }}
      resendCodeProps={{
        onPress: onRetry,
        label: {key: 'VerificationCode.Hint2'},
        buttonLabel: {
          key: 'ResendCode.Button',
        },
      }}
      loading={isLoading}
      onSubmit={onSubmit}></ScreenWithVerificationCode>
  );
};

export default React.memo(AutoTopupOTP);
