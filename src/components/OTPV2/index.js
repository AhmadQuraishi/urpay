// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { Animated, View } from 'react-native';
import i18n from 'i18next';
import { OTPInputField } from './OTPInputField';
import style from '../OTP/OTP.style';
import { SliderModalTitle } from '../SliderModalV2/sliderModalV2';
import TextV2 from '../TextV2';
import { ThemeContext } from 'src/Theme/themeProvider';

type OTPComponentType = {
  title?: string,
  message?: string,
  submitting?: boolean,
  onSubmit: (otp: string) => Promise<void>,
  animationStart?: 'bottom' | 'right',
  isPage?: boolean,
  autoFocus?: boolean,
  resendAction: () => Promise<void> | void,
  close?: () => void,
  setForceResend: (value: boolean) => void,
  forceResend: boolean,
  fieldsRef?: any,
  onClear?: () => void,
  withCircularProgress?: { numOfSteps: number, stepNo: number, text: string },
};
type State = {
  showOTPFields: boolean,
};

class OTP extends React.Component<OTPComponentType, State> {
  _animationValue = new Animated.Value(0);
  _animationTime = 500;

  static contextType = ThemeContext;

  constructor(props) {
    super(props);
    this.state = {
      showOTPFields: false,
    };
  }

  componentDidMount(): * {
    this._animationValue.setValue(0);
    Animated.timing(this._animationValue, {
      toValue: 1,
      duration: this._animationTime,
      useNativeDriver: true,
    }).start(() => {
      this.setState({ showOTPFields: true });
    });
  }

  close = () => {
    this.setState({ showOTPFields: false });
    Animated.timing(this._animationValue, {
      toValue: 0,
      duration: this._animationTime,
      useNativeDriver: true,
    }).start(() => {
      this.props?.close?.();
    });
  };

  render() {
    const { AppStylesV2 } = this.context;
    const styles = style(AppStylesV2);

    return (
      <>
        {(this?.props?.title  ? (
          <View
            {...getTestId('View.b530aa71-cc0f-46a8-b17d-91b90668f3a0')}
            style={styles.textContainer}
          >
            <SliderModalTitle
              {...getTestId(
                'SliderModalTitle.19940a7e-b40e-4941-872c-b16094c26c8f'
              )}
              title={this.props.title}
            />
            <TextV2
              {...getTestId('TextV2.97e01ef0-81e6-4881-ba1a-133d53ab5fb5')}
              size={14}
              weight={'regular'}
              style={[styles.message]}
            >
              {this.props.message ?? ''}
            </TextV2>
          </View>
        ):null)}

        {this.state.showOTPFields && (
          <OTPInputField
            {...getTestId('OTPInputField.bb2a92b9-196b-4888-b3da-6f404ba6e87b')}
            setForceResend={this.props.setForceResend}
            autoFocus={true}
            forceResend={this.props.forceResend}
            onSubmit={this.props.onSubmit}
            onClear={this.props.onClear}
            count={4}
            resendAction={this.props.resendAction}
            ref={this.props.fieldsRef}
          />
        )}
      </>
    );
  }
}

export default OTP;
