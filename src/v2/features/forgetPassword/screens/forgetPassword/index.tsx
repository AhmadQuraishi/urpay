import React, {FC} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ForgetPasswordScreens, IForgetPasswordState} from '../../types';
import OTPScreen from '../oTPScreen';
import QuestionScreen from '../questionScreen';
import PasscodeScreen from '../passcodeScreen';
import ConfirmPasscodeScreen from '../confirmPasscodeScreen';
import {useForgetPasswordController} from './useController';
import {ScreenWithMultiSteps} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {ForgetPasswordContext} from '../../context';

const Stack = createNativeStackNavigator();

interface IForgetPasswordProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  titleSetter?: (title: string) => void;
  initialActiveStep?: number;
  states?: IForgetPasswordState;
}

const ForgetPassword: FC<IForgetPasswordProps> = (props) => {
  const {contextValue} = useForgetPasswordController(props);

  return (
    <ScreenWithMultiSteps
      context={ForgetPasswordContext}
      states={contextValue}
      screenNames={ForgetPasswordScreens}>
      <Stack.Screen name={ForgetPasswordScreens.OTP} component={OTPScreen} />
      <Stack.Screen
        name={ForgetPasswordScreens.QUESTION}
        component={QuestionScreen}
      />
      <Stack.Screen
        name={ForgetPasswordScreens.PASSCODE}
        component={PasscodeScreen}
      />
      <Stack.Screen
        name={ForgetPasswordScreens.CONFIRM_PASSCODE}
        component={ConfirmPasscodeScreen}
      />
    </ScreenWithMultiSteps>
  );
};

ForgetPassword.displayName = 'ForgetPassword';

export default ForgetPassword;
