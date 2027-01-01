// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { Animated, Dimensions, View, TouchableOpacity } from 'react-native';
import styles from './style';
import Text from '../Text';
import { Loader } from '../Loader';
import PasscodeAnimationsFields from '../Passcode.AnimationField';
import PageContainer from '../PageContainer';
import { Util } from 'urpay/utils';
import { Translation } from 'react-i18next';
import { CostumeKeyboard } from '../CostumKeyboard';
import { PageSpace } from '../PageSpace/pageSpace';
import { ThemeContext } from 'src/Theme/themeProvider';

export type Props = {
  title: string,
  message: string,
  forgotPasswordLabel: string,
  submitting: boolean,
  onSubmit: (code: string) => void,
  close: () => void,
  forgotPasswordVisable: boolean,
  forgotPasswordAction: () => void,
  userPhoto: string,
  t: () => void,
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
  onChangeText = (value: string) => {
    this._inputField.current.onInputChange(value);
  };

  clearKeeyboard = () => {
    this._keyboardRef.current.clear();
  };

  render() {
    const { AppStylesV2 } = this.context;
    const style = styles(AppStylesV2);

    return (
      <PageContainer
        {...getTestId('PageContainer.45e74134-2341-4fd7-ba6e-973c330b26a4')}
        withBottomPadding={false}
        withPadding={true}
        withScroll={false}
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 30,
        }}
        bgColor={style.background_light}
      >
        <View
          {...getTestId('View.4c52fe20-fab1-4a8c-b9dd-7ba31872e025')}
          style={{ flex: 1 }}
        >
          <View
            {...getTestId('View.62988387-200f-4a69-8da5-97c12468ef4e')}
            style={style.textContainer}
          >
            <Text
              {...getTestId('Text.1fca2237-43d5-4c65-8d84-6de6906b7784')}
              size={12}
              weight={'regular'}
              style={style.header}
            >
              {this.props.title}
            </Text>
            <Text
              {...getTestId('Text.f97ae47e-5085-439d-b509-1b839b2f4ded')}
              size={6}
              weight={'regular'}
              type={'normal'}
              style={[style.message]}
            >
              {this.props.message}
            </Text>
          </View>
          <View
            {...getTestId('View.ace36241-880d-45f3-8319-00c8eab15de8')}
            style={{
              flex: 1,
              justifyContent: 'center',
            }}
          >
            {this.state.showOTPFields && (
              <PasscodeAnimationsFields
                {...getTestId(
                  'PasscodeAnimationsFields.fade98fb-f0be-4af3-8a70-e7690783ce80'
                )}
                ref={this._inputField}
                focus={false}
                onFailed={this.clearKeeyboard}
                onSubmit={this.props.onSubmit}
                hide={this.props?.hideRealKeyboard || false}
              />
            )}
          </View>
          <View
            {...getTestId('View.f588c9c6-6736-4770-a29f-79f40749d2b9')}
            style={{
              flex: 1,
              justifyContent: 'center',
            }}
          >
            <Translation
              {...getTestId('Translation.6e06a83a-7240-42f2-af07-62da1270632f')}
            >
              {(t, { i18n }) => {
                if (this.props.forgotPasswordVisable !== true) {
                  return null;
                }
                return (
                  <TouchableOpacity
                    {...getTestId(
                      'TouchableOpacity.a4c946e7-5bce-4c4e-b9f0-0ef1fc3aeebd'
                    )}
                    onPress={this.props.forgotPasswordAction}
                  >
                    <Text
                      {...getTestId(
                        'Text.515c6e49-4461-49c4-8256-b4723b004982'
                      )}
                      weight={'bold'}
                      size={8}
                      style={style.forgot}
                    >
                      {t('general.didYouForgetYourPasscode')}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            </Translation>
          </View>
        </View>
        <PageSpace
          {...getTestId('PageSpace.34187f09-ace1-4881-8ba5-c25c8fbcd5dc')}
        />
        <View
          {...getTestId('View.8f0a1cf1-6571-4025-b209-70a7c609470a')}
          style={{ flexGrow: 0, width: '100%' }}
        >
          <CostumeKeyboard
            {...getTestId(
              'CostumeKeyboard.a68476c4-11f6-4d3d-b6ea-512ceddbc2be'
            )}
            FaceIdAction={
              typeof this.props.FaceIdAction === 'function'
                ? this.props.FaceIdAction
                : undefined
            }
            withDot={false}
            ref={this._keyboardRef}
            onTextChange={this.onChangeText}
            maxLength={8}
          />
        </View>
        <View
          {...getTestId('View.967f3d60-84fd-4836-aedc-38f9476cd980')}
          style={{ height: 55 }}
        />
        <Loader
          {...getTestId('Loader.c127e3f2-52f1-4b29-be46-28129c810d7c')}
          visible={this.props.submitting}
        />
      </PageContainer>
    );
  }
}

export default Passcode;
