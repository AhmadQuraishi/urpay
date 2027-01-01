// @flow
import * as React from 'react';
import {
  Animated,
  Platform,
  TextInput,
  TouchableWithoutFeedback,
} from 'react-native';
import styles from './style';
import { Util } from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import { ThemeContext } from 'src/Theme/themeProvider';

export type Props = {
  count?: number,
  animateOnClear?: boolean,
  onSubmit: (value: string) => Promise<*>,
  onFailed: () => void,
  isCVV: Boolean,
};

type State = {
  animationVariables: any,
  passcode: string,
};

class PasscodeAnimationsFields extends React.Component<Props, State> {
  static contextType = ThemeContext;

  inputRef: * = React.createRef();
  animationVariables: Array<Object> = [];
  wrongAnimation: * = new Animated.Value(0);
  mountAnimation: * = new Animated.Value(0);
  blurTimeout = null;
  foucusTimeout = null;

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
    this.setState({ passcode: '' });
  }
  componentDidUpdate(prevProps) {
    if (
      (this.props.isOpenModel ?? false) !== (prevProps.isOpenModel ?? false)
    ) {
      if (this.props.isOpenModel ?? false) {
        if (this.inputRef.current) {
          this.blurTimeout = setTimeout(() => {
            this.inputRef.current.blur();
          }, 300);
        }
      } else {
        this.inputRef.current.focus();
        if (this.blurTimeout) {
          clearTimeout(this.blurTimeout);
          this.blurTimeout = null;
        }
      }
    }
  }

  componentWillUnmount() {
    if (this.blurTimeout && this.foucusTimeout) {
      clearTimeout(this.blurTimeout);
      clearTimeout(this.foucusTimeout);
      this.blurTimeout = null;
      this.foucusTimeout = null;
    }
  }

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
    if (value.length === (this.props.count ?? 4)) {
      if (value !== this.state.passcode) {
        this.onSubmit(value);
        if (this.props.isCVV) {
          this.clearFields(true);
        }
      }
    }
    //start the animation in parallel
    Animated.parallel(animationList).start();
  };

  inputPressed: * = () => {
    if (Platform.OS === 'android') {
      this.inputRef.current.blur();
      if (!this.props?.isOpenModel) {
        this.foucusTimeout = setTimeout(() => {
          if (typeof this.inputRef?.current?.focus === 'function') {
            this.inputRef?.current?.focus();
          }
        }, 200);
      }
    } else {
      this.inputRef.current.focus();
      if (this.foucusTimeout) {
        clearTimeout(this.foucusTimeout);
        this.foucusTimeout = null;
      }
    }
  };

  onSubmit: * = async (data) => {
    try {
      await this.props.onSubmit(data);
    } catch (e) {
      // will reject the promise in case we need to clear the fields.
      this.clearFields(true);
      this.inputPressed();
    }
  };

  clearFields: * = (error) => {
    this.setState({ error: error ? error : undefined, passcode: '' });
    //make first input view active
    if (typeof this.props.onFailed === 'function') {
      this.props.onFailed();
    }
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
  };

  borderStyle = (index, total) => {
    const { AppStylesV2 } = this.context;

    if (this.state.error) {
      if (this.state.passcode.length - 1 == index) {
        return {
          borderWidth: 1.5,
          borderColor: AppStylesV2.content_negative,
        };
      }
    }
    if (this.state.passcode.length - 1 === index) {
      return {
        borderWidth: 1.5,
        borderColor: AppStylesV2.border_action,
      };
    }
  };

  passCodeStyle = (index) => {
    const { AppStylesV2 } = this.context;

    if (this.state.error) {
      if (this.state.passcode.length > index) {
        return {
          backgroundColor: AppStylesV2.content_negative,
        };
      }
    }
    if (
      this.state.passcode.length - 1 === index ||
      this.state.passcode.length - 1 > index
    ) {
      return {
        backgroundColor: AppStylesV2.content_action_light,
      };
    } else {
      return {
        backgroundColor: AppStylesV2.otp_empty,
      };
    }
  };

  getCurrentPasscode = () => {
    return this.state.passcode;
  };

  render(): * {
    const { AppStylesV2 } = this.context;
    const style = styles(AppStylesV2);
    return (
      <TouchableWithoutFeedback
        {...getTestId('passCode.screen')}
        onPress={this.inputPressed}
      >
        <Animated.View
          style={[
            style.inputFieldMainContainer,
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
          {this.state.animationVariables.map((animation, index, arr) => {
            return (
              <Animated.View
                key={`PasscodeAnimationsFields-${index}`}
                style={[
                  style.passcodeContainer,
                  this.borderStyle(index, arr.length - 1),
                ]}
              >
                <Animated.View
                  key={index}
                  style={[
                    style.passcode,
                    this.passCodeStyle(index, arr.length - 1),
                    {},
                  ]}
                />
              </Animated.View>
            );
          })}

          <TextInput
            {...getTestId(`passCodeText.screen`)}
            ref={this.inputRef}
            spellCheck={false}
            maxLength={this.props.count ?? 4}
            editable={true}
            value={this.state.passcode}
            style={style.inputField}
            blurOnSubmit={false}
            autoFocus={true}
            keyboardType={'number-pad'}
            onChangeText={this.onInputChange}
          />
        </Animated.View>
      </TouchableWithoutFeedback>
    );
  }
}

export default PasscodeAnimationsFields;
