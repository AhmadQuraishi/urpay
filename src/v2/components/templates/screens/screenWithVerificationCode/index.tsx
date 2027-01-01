import React, {memo, useEffect, useRef} from 'react';
import {View} from 'react-native';
import Screen, {IScreenProps} from '../screen';
import VerificationCodeView, {
  IVerificationCodeViewRef,
} from 'src/v2/components/molecules/verificationCodeView';
import ResendCodeReview, {
  IReSendCodeReviewProps,
} from 'src/v2/components/molecules/resendCodeReview';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

export interface IScreenWithVerificationCodeProps extends IScreenProps {
  numberOfFields?: number;
  onSubmit?: (code: string) => Promise<boolean>;
  sms?: boolean;
  onResendCode?: () => void;
  secureText?: boolean;
  resendCodeProps?: IReSendCodeReviewProps;
  loading?: boolean;
  resetFields?: boolean;
}

const ScreenWithVerificationCode: React.FC<
  IScreenWithVerificationCodeProps
> = ({
  numberOfFields = 4,
  onSubmit,
  sms = false,
  headerProps,
  footerProps,
  bannerProps,
  children,
  secureText = false,
  resendCodeProps,
  loading = false,
  resetFields,
}) => {
  const viewStyle = useStyle(styles);
  const ref = useRef<IVerificationCodeViewRef | null>(null);

  useEffect(() => {
    if (resetFields) ref.current?.clear();
  }, [resetFields]);

  return (
    <>
      <Screen
        headerProps={headerProps}
        footerProps={footerProps}
        bannerProps={bannerProps}
        screenLoader={loading}>
        <VerificationCodeView
          ref={ref}
          numberOfFields={numberOfFields}
          onComplete={onSubmit}
          disabled={false}
          autoFocus={true}
          secureText={secureText}
          sms={sms}
          style={viewStyle.verificationCodeContainer}
        />
        <View style={viewStyle.resendCodecContainer}>
          {resendCodeProps && <ResendCodeReview {...resendCodeProps} />}
        </View>
        {children}
      </Screen>
    </>
  );
};

export default memo(ScreenWithVerificationCode);
