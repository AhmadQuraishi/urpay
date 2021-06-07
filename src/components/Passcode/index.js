// @flow
import * as React from 'react';
import {Animated, Dimensions, View, TouchableOpacity} from 'react-native';
import style from './style';
import Text from '../Text';
import {AppHeader} from '../AppHeader';
import {Loader} from '../Loader';
import PasscodeAnimationsFields from '../Passcode.AnimationField';
import {AppStyles} from '../../App.style';
import PageContainer from '../PageContainer';
import {GradientContainer} from '../GradientContainer';
import Icon from '../Icons';
import {Util} from '../../util';
import {ProfilePicture} from '../ProfilePicture';
import {Translation} from 'react-i18next';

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
  static defaultProps: * = {
    animationStart: 'right',
  };
  _screenWidth = Dimensions.get('window').width;
  _screenHeight = Dimensions.get('window').height;
  _animationValue = new Animated.Value(0);
  _animationTime = 500;

  _inputField = React.createRef();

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
      this.setState({showOTPFields: true});
    });
  }

  close: * = () => {
    this.setState({showOTPFields: false});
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

  render() {
    return (
      <PageContainer withPadding={false}>
        <AppHeader
          withGradiant={false}
          style={{backgroundColor: 'transparent', zIndex: 10}}
          leftIcon={{icon: 'Back', action: this.close}}
        />
        <GradientContainer
          colors={AppStyles.gradiant_color_1}
          style={style.bodyContainer}>
          <PageContainer
            bgColor={'transparent'}
            withPadding={true}
            style={{paddingTop: 80, marginTop: -60}}>
            <Icon
              name={'Verification'}
              width={40}
              height={60}
              style={{alignSelf: 'center', marginBottom: 40}}
              fill={'blue'}
            />
            <Icon
              name={'FillBackGround'}
              width={this._screenWidth}
              height={this._screenHeight}
              style={{position: 'absolute', left: 0, bottom: 0}}
              fill={AppStyles.base_color_10}
            />
            <View
              style={{
                zIndex: 30,
                alignSelf: 'center',
                width: '100%',
                borderRadius: 15,
                paddingHorizontal: 15,
                backgroundColor: AppStyles.base_color_10,
                shadowColor: AppStyles.base_color_1,
                shadowOffset: {width: 0, height: 1},
                shadowOpacity: 0.5,
                shadowRadius: 5,
                elevation: 2,
                paddingBottom: 40,
              }}>
              <View style={style.textContainer}>
                <Text size={12} weight={'regular'} style={style.header}>
                  {this.props.title}
                </Text>
                <Text
                  size={5}
                  weight={'regular'}
                  type={'normal'}
                  style={[style.message]}>
                  {this.props.message}
                </Text>
              </View>
              {this.state.showOTPFields && (
                <PasscodeAnimationsFields
                  ref={this._inputField}
                  onSubmit={this.props.onSubmit}
                />
              )}
              <Translation>
                {(t, {i18n}) => {
                  if (this.props.forgotPasswordVisable !== true) {
                    return null;
                  }
                  return (
                    <TouchableOpacity
                      style={{marginTop: 20, marginBottom: 20}}
                      onPress={this.props.forgotPasswordAction}>
                      <Text weight={'bold'} size={5} style={style.forgot}>
                        {t('Did you forget your passcode?')}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              </Translation>
            </View>
          </PageContainer>

          <Loader visible={this.props.submitting} />
        </GradientContainer>
      </PageContainer>
    );
  }
}

export default Passcode;
