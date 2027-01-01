// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import { Animated, View } from 'react-native';
import i18n from 'i18next';
import { SliderModalTitle } from '../SliderModalV2/sliderModalV2';
import Text from '../Text';
import { OTPInputField } from './OTPInputField';

import style from './OTP.style';
import { ThemeContext } from 'src/Theme/themeProvider';

type OTPComponentType = {
  title?: string;
  message?: string;
  submitting?: boolean;
  onSubmit: (otp: string) => Promise<void>;
  animationStart?: 'bottom' | 'right';
  isPage?: boolean;
  autoFocus?: boolean;
  resendAction?: () => void;
  close?: () => void;
  setForceResend?: () => void;
  forceResend?: boolean;
  fieldsRef?: any;
  onClear?: () => void;
  defaultValue?: string;
};

type State = {
  showOTPFields: boolean;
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

  componentDidMount() {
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
        <View
          {...getTestId('View.fb00ad2e-a489-425d-93e9-75ae1b5d6346')}
          style={styles.textContainer}
        >
          <SliderModalTitle
            {...getTestId(
              'SliderModalTitle.91526038-918e-4716-9b82-c60084119c77'
            )}
            title={
              this.props.title ?? i18n.t('authentication.verificationCode')
            }
          />
          <Text
            {...getTestId('Text.a07c70a2-88fd-4da3-8b1c-219809ed5a87')}
            size={7}
            weight={'regular'}
            style={[styles.message]}
          >
            {this.props.message ?? ''}
          </Text>
        </View>

        {this.state.showOTPFields && (
          <OTPInputField
            {...getTestId('OTPInputField.999c11be-6452-487b-84b0-4e09f1c29fda')}
            setForceResend={this.props.setForceResend}
            autoFocus={true}
            forceResend={this.props.forceResend}
            onSubmit={this.props.onSubmit}
            onClear={this.props.onClear}
            count={4}
            resendAction={this.props.resendAction}
            ref={this.props.fieldsRef}
            defaultValue={
              this.props.defaultValue === null ? '' : this.props.defaultValue
            }
          />
        )}
      </>
    );
  }
}

export default OTP;
