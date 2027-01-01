// @flow
import * as React from 'react';
import { Animated, Dimensions, View, TouchableOpacity } from 'react-native';
import styles from './style';
import Text from '../TextV2';
import PasscodeAnimationsFields from './animationFields';
import { Util } from 'urpay/utils';
import { Translation } from 'react-i18next';
import getTestId from 'urpay/utils/getTestId';
import { ThemeContext } from 'src/Theme/themeProvider';

export type Props = {
  title: string,
  message: string,
  forgotPasswordLabel: string,
  submitting: boolean,
  onSubmit: (code: string) => any,
  close: () => void,
  forgotPasswordVisable: boolean,
  forgotPasswordAction: () => void,
  userPhoto: string,
  t: () => void,
  numOfInputs: number,
  isCVV?: Boolean,
};

type State = {
  showOTPFields: boolean,
};

class Passcode extends React.Component<Props, State> {
  static contextType = ThemeContext;

  _screenWidth = Dimensions.get('window').width;
  _screenHeight = Dimensions.get('window').height;
  _animationValue = new Animated.Value(0);
  _animationTime = 500;

  _inputField = React.createRef();
  _keyboardRef = React.createRef();

  constructor(props: Props) {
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

  close: * = () => {
    this.setState({ showOTPFields: false });
    Animated.timing(this._animationValue, {
      toValue: 0,
      duration: this._animationTime,
      useNativeDriver: true,
    }).start(() => {
      this.props.close();
    });
  };

  getProfileImg = (img) => {
    if (img) {
      return Util.Functions.GetProfileImageURI(img, 'small');
    } else {
      return null;
    }
  };

  getCurrentPasscode = () => {
    return this._inputField.current?.getCurrentPasscode?.() || ""
  }

  // onChangeText = (value: string) => {
  //   this._inputField.current.onInputChange(value);
  // };
  //
  // clearKeeyboard = () => {
  //   this._keyboardRef.current.clear();
  // };

  render() {
    const { AppStylesV2 } = this.context;
    const style = styles(AppStylesV2);

    return (
      <View {...getTestId('passCode.screen')} style={{ flex: 0.43 }}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
          }}>
          {this.state.showOTPFields && (
            <PasscodeAnimationsFields
              isOpenModel={this.props.isOpen}
              ref={this._inputField}
              onFailed={this.clearKeeyboard}
              onSubmit={this.props.onSubmit}
              count={this.props.numOfInputs}
              isCVV={this.props.isCVV ?? false}
              focus={true}
              {...this.props}
            />
          )}
        </View>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
          }}>
          <Translation>
            {(t, { i18n }) => {
              if (this.props.forgotPasswordVisable !== true) {
                return null;
              }
              return (
                <>
                  <TouchableOpacity
                    {...getTestId('general.passwordReset')}
                    onPress={this.props.forgotPasswordAction}
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'center',
                    }}>
                    <Text
                      size={'14'}
                      style={style.forgot}
                      color={AppStylesV2.content_action_light}>
                      {t('general.forgotYourPassword')}
                    </Text>
                  </TouchableOpacity>
                </>
              );
            }}
          </Translation>
        </View>
      </View>
    );
  }
}

export default Passcode;
