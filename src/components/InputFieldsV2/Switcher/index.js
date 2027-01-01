// @flow
import React from 'react';
import {useTranslation} from 'react-i18next';
import {
  Animated,
  I18nManager,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import getTestId from 'urpay/utils/getTestId';

type Props = {
  name?: string,
  form?: any,
  field?: any,
  style?: Object,
  value: boolean,
  upperFunction?: (value: boolean) => void,
  initialValue?: boolean,
  bgColor?: string,
  disabled?: boolean,
  closedBgColor?: string,
  parentHandleValue?: boolean,
  enableValue?: boolean,
  onChange?: () => any,
  parentHandleValue?: boolean,
  btnColor?: string,
};

const Switcher = ({style = {}, value = false, upperFunction = (value) => {}, initialValue = false, parentHandleValue = false, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const [val, setValue] = React.useState(
    parentHandleValue === true ? value : initialValue,
  );
  const animationRef = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    switchValue();
  }, [val]);

  React.useEffect(() => {
    setValue(value || initialValue || false);
  }, [value, initialValue]);

  const switchValueToFalse = () => {
    Animated.timing(animationRef, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };
  const switchValueToTrue = () => {
    Animated.timing(animationRef, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const onChange = () => {
    if (props.form) {
      props.form.handleChange(props.field?.name)(
        val === true ? 'false' : 'true',
      );
    } else {
      upperFunction(!value);
    }

    if (parentHandleValue === true) {
      return;
    }
    setValue(!val);
  };

  const currentValue = () => {
    return props.field ? props.field.value === 'true' : value;
  };

  const isFieldDisabled = () => {
    if (props.form) {
      return props?.disabled === true || props.form.isSubmitting === true;
    } else {
      return props.disabled === true;
    }
  };

  const switchValue = () => {
    if (val) {
      switchValueToFalse();
    } else {
      switchValueToTrue();
    }
  };
  const getBackgroundColor = {
    backgroundColor: animationRef.interpolate({
      inputRange: [0, 1],
      outputRange: [
        props?.closedBgColor ?? AppStylesV2.button_disabled,
        props?.bgColor ?? AppStylesV2.button_primary,
      ],
    }),
  };
  return (
    <TouchableWithoutFeedback
      {...getTestId(`switcher-${props?.field?.name || props?.name}`)}
      onPress={props.onChange || onChange}
      disabled={isFieldDisabled()}>
      <Animated.View
        style={[
          getBackgroundColor,
          {
            width: 44,
            height: 26,
            borderRadius: 32,
            paddingHorizontal: 5,
            marginTop: 10,
            justifyContent: 'center',
          },
          style,
        ]}>
        <Animated.View
          style={{
            position: 'absolute',
            width: 18,
            height: 18,
            borderRadius: 18,
            backgroundColor:AppStylesV2.content_inverted,
            left: 4,
            transform: [
              {
                translateX: animationRef.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, I18nManager.isRTL ? -16 : 16],
                }),
              },
            ],
          }}>
          <View
            style={{
              width: 18,
              height: 18,
              borderRadius: 18,
            }}
          />
        </Animated.View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};export default Switcher;
