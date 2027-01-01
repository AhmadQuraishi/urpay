// @flow
import React, { Component } from 'react';
import {
  Animated,
  Platform,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import style from './style';
import { OTP_ResendAction } from './resendAction';
import { Util } from 'urpay/utils';
import Text from '../TextV2';
import { SquircleView } from 'react-native-figma-squircle';
import {
  retrieveVerificationCode,
  startSmsHandling,
} from '@eabdullazyanov/react-native-sms-user-consent';
import { useFocusEffect } from '@react-navigation/native';
import getTestId from 'urpay/utils/getTestId';
import { ThemeContext } from 'src/Theme/themeProvider';

function FetchSMS({ retrieveOTP }) {
  useFocusEffect(
    React.useCallback(() => {
      const unsubscribe = startSmsHandling((event) => retrieveOTP(event));
      return () => unsubscribe();
    }, [])
  );
  return null;
}
//const stopSms = startSmsHandling((event) => this.retrieveOTP(event));
//return stopSms
export type Props = {
  count?: number,
  animateOnClear?: boolean,
  resendAction?: () => void,
  onSubmit: (value: string) => Promise<*>,
  setForceResend: () => void,
  forceResend: boolean,
  autoFocus: boolean,
  secure?: boolean,
  onClear: () => void,
  error: any,
};

type States = {
  animationVariables: [],
  passcode: string,
  resending: boolean,
  error: string,
};

export class OTPInputField extends Component<Props, States> {
  static contextType = ThemeContext;

  inputRef: * = React.createRef();
  animationVariables: Array<Object> = [];
  wrongAnimation: * = new Animated.Value(0);
  mountAnimation: * = new Animated.Value(0);

  constructor(props: Props) {
    super(props);
    this.state = {
      animationVariables: [],
      passcode: '',
      error: undefined,
    };
  }

  componentDidMount(): * {
    //create animations fields variables
    const animationsList = [];
    for (let x = 0; x < (this.props.count ?? 4); x++) {
      animationsList[x] = new Animated.Value(x === 0 ? 1 : 0);
    }

    //set animation fields in the state and start mount animation.
    this.setState(
      {
        animationVariables: animationsList,
      },
      () => {
        Animated.timing(this.mountAnimation, {
          toValue: 1,
          duration: 500,
          useNativeDriver: false,
        }).start();
      }
    );
  }

  retrieveOTP = (event) => {
    try {
      const receivedSms = event?.sms;
      if (!receivedSms) {
        console.warn('No SMS received!');
        return;
      }
      const retrievedCode = retrieveVerificationCode(receivedSms, 4);
      if (!retrievedCode) {
        console.warn('No code retrieved!');
        return;
      }
      this.onInputChange(retrievedCode);
    } catch (e) {
      console.error('retrieveVerificationCode', e);
    }
  };

  /**
   * called when the user start typing. when the user will type we have to animation all the fields
   * we will make the current input view bigger and the rest will be smaller
   * @param value
   * @returns {Promise<void>}
   */
  onInputChange: * = async (value): * => {
    value = Util.Functions.ConvertDigitsToArabic(value);

    const animationList = [];
    // loop over all fields views and create animation for each one based on the field status(active or not)
    for (let x = 0; x < (this.props.count ?? 4); x++) {
      animationList.push(
        Animated.timing(this.state.animationVariables[x], {
          toValue: x === value.length ? 1 : 0,
          duration: 250,
          useNativeDriver: true,
        })
      );
    }

    if (this.state.error && this.state.passcode === '') {
      this.setState({ passcode: value, error: undefined });
    } else {
      this.setState({ passcode: value });
    }
    if (
      value.length === (this.props.count ?? 4) &&
      (Util.Functions.IsIOS() ? value !== this.state.passcode : true)
    ) {
      this.onSubmit(value);
    }
    //start the animation in parallel
    Animated.parallel(animationList).start();
  };

  inputPressed: * = () => {
    if (Platform.OS === 'android') {
      this.inputRef.current.blur();
      setTimeout(() => {
        this.inputRef.current.focus();
      }, 200);
    }
  };

  onSubmit = async (data) => {
    try {
      await this.props.onSubmit(data);
    } catch (e) {
      // will reject the promise in case we need to clear the fields.
      console.error('wrong OTP', e);

      this.clearFields('wrong OTP');
    }
  };

  clearFields: * = (error) => {
    this.setState({ passcode: '' });
    //make first input view active
    Animated.timing(this.state.animationVariables[0], {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    }).start();

    //check if we have to do clear animation (shake animation)
    if ((this.props.animateOnClear ?? true) === true) {
      Animated.loop(
        Animated.timing(this.wrongAnimation, {
          toValue: 1,
          duration: 250,
          useNativeDriver: false,
        }),
        { iterations: 2 }
      ).start();
    }

    if (typeof this.props.onClear === 'function') {
      this.props.onClear();
    }
  };

  cardStyle = (index) => {
    const { AppStylesV2 } = this.context;

    if (this.state.error) {
      if (this.state?.passcode?.length > index) {
        return {
          backgroundColor: `rgba(${Util.Functions.HexToRgb(
            AppStylesV2.content_negative
          )},0.1)`,
        };
      }
    }
    if (this.state.passcode.length - 1 > index) {
      return {
        backgroundColor: AppStylesV2.otp_filled,
      };
    }
    if (this.state.passcode.length - 1 === index) {
      return {
        backgroundColor: AppStylesV2.otp_filling,
      };
    } else {
      return {
        backgroundColor: AppStylesV2.otp_empty,
      };
    }
  };

  textStyle = (index) => {
    const { AppStylesV2 } = this.context;

    if (this.state.error) {
      return {
        color: AppStylesV2.content_negative,
      };
    }
    if (this.state.passcode.length - 1 > index) {
      return {
        color: AppStylesV2.content_action_light,
      };
    }
    if (this.state.passcode.length - 1 === index) {
      return {
        color: AppStylesV2.light,
      };
    } else {
      return {
        color: AppStylesV2.content_inverted,
      };
    }
  };
  resendAction: * = async (): * => {
    this.setState({ resending: true });
    await this.props.resendAction();
    this.setState({ resending: false });
  };

  render() {
    const { AppStylesV2 } = this.context;
    const styles = style(AppStylesV2);
    return (
      <View>
        {Platform.OS === 'android' && (
          <FetchSMS retrieveOTP={this.retrieveOTP} />
        )}
        <TouchableWithoutFeedback
          {...getTestId('otp.screen.otp.main')}
          onPress={this.inputPressed}
          hitSlop={{ left: 20, right: 20, top: 20, bottom: 20 }}
        >
          <Animated.View
            style={[
              styles.inputFieldsMainContainer,
              {
                opacity: this.mountAnimation,
                transform: [
                  {
                    translateX: this.wrongAnimation.interpolate({
                      inputRange: [0, 0.33, 0.66, 1],
                      outputRange: [0, -20, 20, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            {this.state.animationVariables.map((animation, index) => {
              return (
                <SquircleView
                  key={`OTP-Input-Field-${index}`}
                  {...getTestId(`OTP-Input-Field-${index}`)}
                  style={[styles.otpFields, this.cardStyle(index)]}
                  squircleParams={{
                    cornerSmoothing: 1,
                    cornerRadius: AppStylesV2.border_radius,
                    fillColor: this.cardStyle(index),
                  }}
                >
                  <Animated.View key={index} style={[this.cardStyle(index)]}>
                    <Text
                      size={'36'}
                      weight={'regular'}
                      style={[styles.otpText, this.textStyle(index)]}
                    >
                      {this.state.passcode[index]}
                    </Text>
                  </Animated.View>
                </SquircleView>
              );
            })}
            <TextInput
              {...getTestId('TextInput.otp.screen.otp.main')}
              ref={this.inputRef}
              caretHidden={true}
              maxLength={this.props.count ?? 4}
              editable={true}
              value={this.state.passcode}
              onChangeText={this.onInputChange}
              style={styles.inputField}
              blurOnSubmit={false}
              autoFocus={this.props.autoFocus}
              keyboardType={'number-pad'}
            />
          </Animated.View>
        </TouchableWithoutFeedback>
        {this.state.error && (
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 10,
            }}
          >
            <Text
              size={'12'}
              weight={'light'}
              color={AppStylesV2.content_negative}
            >
              {this.state.error}
            </Text>
          </View>
        )}
        {typeof this.props.resendAction === 'function' && (
          <OTP_ResendAction
            setForceResend={this.props.setForceResend}
            forceResend={this.props.forceResend}
            action={this.resendAction}
          />
        )}
      </View>
    );
  }
}
