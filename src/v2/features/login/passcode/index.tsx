import React, {useMemo} from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {useController} from './useController';
import Button from 'src/v2/components/atoms/button';
import {useNavigation} from '@react-navigation/core';
import {IReSendCodeReviewProps} from 'src/v2/components/molecules/resendCodeReview';
import {styles} from './styles';
import {useStyle} from 'src/Theme/useStyle';

const LoginPasscode: React.FC = () => {
  // Controller
  const {onSubmit, submitting, onForgotPassword, removeLogin, resetFields} =
    useController();
  const navigation = useNavigation<any>();
  const viewStyle = useStyle(styles);
  // Header configuration
  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'CUSTOM',
      leftComponent: (
        <Button
          iconName="doorExitArrow"
          onPress={removeLogin}
          type="icon_action"
          iconFill={viewStyle.iconBlackColor}
        />
      ),
      rightComponent: (
        <Button
          label={{key: 'Dashboard.Language.Header'}}
          iconName="World#revamp"
          iconFill={viewStyle.iconColor}
          onPress={() => navigation.navigate('Language')}
          type="tertiary_default"
          iconPosition="END"
        />
      ),
      headerLabel: {key: 'LoginReg.LoginPasscode.Title'},
      subTitleProp: {
        label: {key: 'LoginReg.LoginPasscode.Description'},
      },
    }),
    [removeLogin]
  );

  const resendCodeProps: IReSendCodeReviewProps = useMemo(
    () => ({
      buttonLabel: {key: 'general.forgotYourPassword'},
      onPress: onForgotPassword,
    }),
    [onForgotPassword]
  );

  return (
    <ScreenWithVerificationCode
      headerProps={headerProps}
      numberOfFields={4} // Passcode is typically 6 digits
      onSubmit={onSubmit}
      sms={false} // This is passcode, not SMS
      secureText={true} // Hide passcode input
      resendCodeProps={resendCodeProps}
      loading={submitting}
      resetFields={resetFields}
    />
  );
};

export default LoginPasscode;
