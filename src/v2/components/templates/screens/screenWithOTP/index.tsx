import React, {useMemo} from 'react';
import ScreenWithVerificationCode, {
  IScreenWithVerificationCodeProps,
} from '../screenWithVerificationCode';
import useScreenWithOTPController, {
  IUseScreenWithOTPControllerProps,
} from './controller';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IReSendCodeReviewProps} from 'src/v2/components/molecules/resendCodeReview';
import {useTranslation} from 'react-i18next';

interface IScreenWithOTPProps
  extends IScreenWithVerificationCodeProps,
    IUseScreenWithOTPControllerProps {}

const ScreenWithOTP: React.FC<IScreenWithOTPProps> = ({
  loading: forceLoading,
  ...reset
}) => {
  const {
    resendOTP,
    validateOTP,
    loading,
    lastFourDigit,
    headerProps: headerPropsFromController,
    resetFields,
  } = useScreenWithOTPController(reset);
  const {t} = useTranslation();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'POP',
      headerLabel: {key: 'VerificationCode.Title'},
      subTitleLabel:
        t('VerificationCode.Description1') + ` 05XXXX${lastFourDigit}`,
      ...headerPropsFromController,
    }),
    [lastFourDigit, t, headerPropsFromController]
  );
  const resendCodeProps: IReSendCodeReviewProps = useMemo(
    () => ({
      timer: 120,
      buttonLabel: {key: 'VerificationCode.Link'},
      label: {key: 'VerificationCode.Hint2'},
      onPress: resendOTP,
    }),
    [resendOTP]
  );

  return (
    <ScreenWithVerificationCode
      numberOfFields={4}
      onSubmit={validateOTP}
      sms={true}
      secureText={false}
      resendCodeProps={resendCodeProps}
      headerProps={headerProps}
      loading={loading || forceLoading}
      resetFields={resetFields}
      {...reset}
    />
  );
};
export default React.memo(ScreenWithOTP);
