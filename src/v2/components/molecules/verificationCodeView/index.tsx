import React, {
  useState,
  useRef,
  useCallback,
  useImperativeHandle,
  forwardRef,
  useEffect,
} from 'react';
import {
  Platform,
  View,
  StyleProp,
  ViewStyle,
} from 'react-native';
import {
  retrieveVerificationCode,
  startSmsHandling,
} from '@eabdullazyanov/react-native-sms-user-consent';
import { useFocusEffect } from '@react-navigation/native';
import { Util } from 'urpay/utils';
import { useStyle } from 'src/Theme/useStyle';
import InputField, { InputFieldRef } from '../../atoms/inputField';
import styles from './styles';
import Text from '../../atoms/text';
import TouchableOpacity from '../../atoms/touchableOpacity';

export interface IVerificationCodeViewRef {
  focus: () => void;
  blur: () => void;
  clear: () => void;
  setValue: (otp: string) => void;
  getValue: () => string;
}

interface IVerificationCodeViewProps {
  numberOfFields?: number;
  onComplete: (otp: string) => Promise<boolean>;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  autoFocus?: boolean;
  secureText?: boolean;
  sms?: boolean;
}

const FetchSMS = ({
  retrieveOTP,
  enabled,
}: {
  retrieveOTP: (event: any) => void;
  enabled: boolean;
}) => {
  useFocusEffect(
    useCallback(() => {
      if (Platform.OS === 'android' && enabled) {
        const unsubscribe = startSmsHandling((event) => retrieveOTP(event));
        return () => unsubscribe();
      }
      return () => { };
    }, [retrieveOTP, enabled])
  );
  return null;
};

const VerificationCodeView = forwardRef<
  IVerificationCodeViewRef,
  IVerificationCodeViewProps
>(
  (
    {
      numberOfFields = 4,
      onComplete,
      disabled = false,
      style,
      autoFocus = true,
      secureText = false,
      sms = false,
    },
    ref
  ) => {
    const viewStyle = useStyle(styles);
    const [otp, setOtp] = useState<string>('');
    const inputRef = useRef<(InputFieldRef | null)>(null);

    // Auto focus first field.
    // Focus on mount so the keyboard reliably opens even when this view mounts
    // after the screen's navigation focus event has already fired. Re-focus on
    // every screen focus too, to keep the field editable on warm start.
    useEffect(() => {
      if (autoFocus) {
        setImmediate(() => {
          inputRef.current?.focus();
        });
      }
    }, [autoFocus]);

    useFocusEffect(
      useCallback(() => {
        if (!autoFocus) {
          return;
        }
        const timer = setTimeout(() => {
          inputRef.current?.focus();
        }, 250);
        return () => clearTimeout(timer);
      }, [autoFocus])
    );

    useEffect(() => {
      if (otp.length === numberOfFields) {
        handleComplete(otp)
      }
    }, [otp]);

    const handleComplete = useCallback(
      (otpString) => {
        try {
          onComplete(otpString).then((success) => {
              if (!success) {
                clearFields();
              }
            })
            .catch((ex) => {
              clearFields();
            });
        } catch (e) {
          console.error('Error in VerificationCodeView ::handleComplete :: ', e);
        }
      },
      [onComplete]
    );

    // SMS Retrieval Logic
    const retrieveOTP = useCallback(
      (event: any) => {
        try {
          const receivedSms = event?.sms;
          if (!receivedSms) {
            console.warn('No SMS received!');
            return;
          }
          const retrievedCode = retrieveVerificationCode(
            receivedSms,
            numberOfFields
          );
          if (!retrievedCode) {
            console.warn('No code retrieved!');
            return;
          }
          const convertedCode = Util.Functions.ConvertDigitsToArabic(retrievedCode)
          handleSMSAutoFill(convertedCode);
        } catch (e) {
          console.error('retrieveVerificationCode', e);
        }
      },
      [numberOfFields]
    );

    // Handle SMS auto-fill
    const handleSMSAutoFill = useCallback(
      (smsCode: string) => {
        const otpNumber = parseInt(smsCode.trim());
        if (isNaN(otpNumber)) {
          console.warn('Retrieved OTP is not a valid number:', smsCode);
          return;
        }

        const otpString = `${otpNumber}`;
        if (otpString.length !== numberOfFields) {
          console.warn('Retrieved OTP length does not match expected number of fields');
          return;
        };
        setOtp(otpString);
      },
      [numberOfFields, setOtp]
    );

    // Handle text change
    const handleTextChange = useCallback(
      (value: string, index: number) => {
        const converted = Util.Functions.ConvertDigitsToArabic(value);
        const digitsOnly = converted.replace(/[^0-9]/g, '').slice(0, numberOfFields);
        setOtp(digitsOnly);
      },
      [numberOfFields]
    );

    // Handle key press for backspace
    const handleKeyPress = useCallback(
      ({ nativeEvent: { key } }: { nativeEvent: { key: string } }, index: number) => {
        if (key === 'Backspace') {
          setOtp((prev) => prev.slice(0, -1));
        }
      },
      []
    );

    // Clear fields
    const clearFields = useCallback(
      (errorMsg?: string) => {
        setOtp('');
        inputRef.current?.focus();
      },
      [setOtp]
    );

    const focus = useCallback(()=>{
        inputRef.current?.focus();
      },[inputRef.current])

    // Imperative handle
    useImperativeHandle(ref, () => ({
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur(),
      clear: () => clearFields(),
      setValue: (otp: string) => handleSMSAutoFill(otp),
      getValue: () => otp,
    }));

    const otpStyle = useCallback(
      (index: number) => {
        return !!otp.charAt(index) || index === 0
          ? viewStyle.fieldFilled : viewStyle.fieldEmpty
      },
      [
        otp,
        viewStyle.fieldEmpty,
        viewStyle.fieldFilled,
        viewStyle.fieldFocused,
      ]
    );

    return (
      <TouchableOpacity style={style} onPress={focus}>
        {sms && <FetchSMS retrieveOTP={retrieveOTP} enabled={sms} />}
        <View>
          <InputField
            key={`OTP-Input-Field`}
            ref={inputRef}
            value={otp}
            onTextChange={(value) => handleTextChange(value, 0)}
            onKeyPress={(e) => handleKeyPress(e, 0)}
            disabled={disabled}
            secureText={secureText}
            maxLength={numberOfFields}
            keyboardType="numeric"
            textAlign="center"
            selectTextOnFocus={false}
            // returnKeyType="next"
            blurOnSubmit={false}
            style={viewStyle.hiddenInput}
            caretHidden
            placeholder=""
            withAnimation={false}
          />
          <View style={viewStyle.container}>

            {Array.from({ length: numberOfFields }).map((_, index) => {
              const firstEmptyIndex = otp.length;
              const shouldDisable =
                disabled || index > firstEmptyIndex;
              return (
                <Text
                  key={`OTP-Input-Field-${index}`}
                  label={otp.charAt(index) ? secureText ? '*' : otp.charAt(index) : ''}
                  textSize='XXL'
                  weight='bold'
                  align='center'
                  style={[
                    viewStyle.fieldContainer,
                    shouldDisable && viewStyle.fieldDisabled,
                    otpStyle(index)
                  ]}
                />
              );
            })}
          </View>
        </View>
      </TouchableOpacity>
    );
  }
);

export default React.memo(VerificationCodeView);


