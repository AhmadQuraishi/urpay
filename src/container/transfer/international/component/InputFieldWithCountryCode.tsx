import {
  I18nManager,
  Platform,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';
import InputField, {
  InputFieldProps,
} from 'src/components/InputFieldsV2/textInput';
import {useStyle} from 'src/Theme/useStyle';

interface Props extends InputFieldProps {
  style?: StyleProp<ViewStyle>;
  countryCode?: string;
}

export default ({style, countryCode, ...props}: Props) => {
  const styling = useStyle(styles);
  const isRTL = I18nManager.isRTL;
  return (
    <View
      style={[
        {
          flexDirection:
            Platform.OS === 'android' && isRTL ? 'row-reverse' : 'row',
          direction: 'ltr',
        },
        style,
        styling.container,
      ]}>
      <InputField
        isViewOnly={true}
        disabled={true}
        labelAsPlaceHolder={true}
        value={'+' + countryCode}
        inputContainerStyle={{width: 75}}
      />
      <InputField
        {...props}
        inputContainerStyle={[
          {flex: 1, direction: isRTL ? 'rtl' : 'ltr'},
          props.inputContainerStyle,
        ]}
      />
    </View>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 10,
    },
  });
