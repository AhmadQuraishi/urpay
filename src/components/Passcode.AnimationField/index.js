// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {
  Animated,
  Platform,
  TextInput,
  TouchableWithoutFeedback,
} from 'react-native';
import style from './style';
import { Util } from 'urpay/utils';
import { ThemeContext } from 'src/Theme/themeProvider';

export type Props = {
  count?: number,
  animateOnClear?: boolean,
  onSubmit: (value: string) => Promise<*>,
  onFailed: () => void,
  focus?: boolean,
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
  blurTimeout: * = null;
  foucusTimeout: * = null;

  constructor(props: Props) {
    super(props);
    this.state = {
      animationVariables: [],
      passcode: '',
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
  componentDidUpdate(): * {
    if (this.inputRef?.current?.focus) {
      this.blurTimeout = setTimeout(() => {
        if (this.props.hide === true) {
          this.inputRef?.current?.blur();
        }
      }, 20);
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

    this.setState({ passcode: value });
    if (value.length === (this.props.count ?? 4)) {
      this.onSubmit(value);
    }
    //start the animation in parallel
    Animated.parallel(animationList).start();
  };

  inputPressed: * = () => {
    if (this.props.hide === true) {
      return;
    }
    if (Platform.OS === 'android') {
      this.inputRef.current.blur();
      this.foucusTimeout = setTimeout(() => {
        if (typeof this.inputRef?.current?.focus === 'function') {
          this.inputRef?.current?.focus();
        }
      }, 200);
    } else {
      this.inputRef.current.focus();
    }
  };

  componentWillUnmount() {
    if (this.blurTimeout && this.foucusTimeout) {
      clearTimeout(this.blurTimeout);
      clearTimeout(this.foucusTimeout);
      this.blurTimeout = null;
      this.foucusTimeout = null;
    }
  }

  onSubmit: * = async (data) => {
    try {
      await this.props.onSubmit(data);
    } catch (e) {
      // will reject the promise in case we need to clear the fields.
      this.clearFields(true);
      this.inputPressed();
    }
  };

  clearFields: * = () => {
    this.setState({ passcode: '' });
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
    if (this.state.passcode.length === 0) {
      return {
        backgroundColor: AppStylesV2.border_default,
        borderWidth: 1,
      };
    } else if (this.state.passcode.length - 1 === index) {
      return {
        backgroundColor: AppStylesV2.border_action,
        borderWidth: 1,
      };
    } else if (this.state.passcode.length - 1 > index) {
      return {
        backgroundColor: AppStylesV2.border_action,
        borderWidth: 1,
      };
    } else {
      return {
        backgroundColor: AppStylesV2.border_default,
        borderWidth: 1,
      };
    }
  };

  render(): * {
    const { AppStylesV2 } = this.context;
    return (
      <TouchableWithoutFeedback
        {...getTestId(
          'TouchableWithoutFeedback.090ec927-393e-4ac2-ba0d-b3fd6a536543'
        )}
        onPress={this.inputPressed}
      >
        <Animated.View
          {...getTestId('Animated.View.a6c7bbbf-262c-4b04-92e0-178d1b40dc6c')}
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
                {...getTestId(
                  'Animated.View.0c7faee9-ab75-4a13-8121-0f413a07a6ea'
                )}
                key={`PasscodeAnimationsFields-${index}`}
                style={[
                  style.passcode,
                  this.borderStyle(index, arr.length - 1),
                  {},
                ]}
              />
            );
          })}

          <TextInput
            {...getTestId('TextInput.d637db22-d451-4cc3-905d-2d69500d01a2')}
            ref={this.inputRef}
            spellCheck={false}
            caretHidden={true}
            maxLength={this.props.count ?? 4}
            editable={true}
            value={this.state.passcode}
            style={style.inputField}
            blurOnSubmit={false}
            autoFocus={this.props.focus}
            keyboardType={'number-pad'}
          />
        </Animated.View>
      </TouchableWithoutFeedback>
    );
  }
}

export default PasscodeAnimationsFields;
