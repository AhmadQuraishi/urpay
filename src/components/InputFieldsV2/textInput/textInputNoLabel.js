// @flow
import * as React from 'react';
import {
  I18nManager,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {type TextInputProps} from 'react-native';

import {PageSpace} from 'src/components';
import Icon from 'src/components/IconsV2';
import {SharedStyles} from 'src/components/InputFieldsV2/_sharedStyle';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';

type Props = {
  onChange: (value: string) => void,
  placeholder?: string,
  style?: any,
  textInputProps?: TextInputProps,
  validationMessage?: string,
  isSearch?: boolean,
};
export const TextInputNoLabel = ({withBorder = false, placeholder = 'Please enter', isSearch = false, ...props}: Props): React.Node => {
  const SharedStyle = useStyle(SharedStyles);
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const inputRef = React.useRef();
  const [withClear, setWithClear] = React.useState(false);
  const clear = () => {
    inputRef.current.clear();
    onChange('');
  };

  const onChange = (str) => {
    if (str !== '' && !withClear && isSearch) {
      setWithClear(true);
    }
    if (str === '' && withClear) {
      setWithClear(false);
    }
    let newValue = Util.Functions.ConvertDigitsToArabic(str);
    props.onChange(newValue);
  };
  const isTouched =
    Util.Functions.Resolve(props?.field?.name, props?.form?.touched) === true;
  const errors = Util.Functions.Resolve(
    props?.field?.name,
    props?.form?.errors
  );

  const isInvalid =
    props?.validationMessage?.length > 0 ||
    (props.form &&
      errors &&
      (isTouched === true || props.form.submitCount > 0));

  return (
    <View
      style={[
        style.container,
        isInvalid ? SharedStyle.InValidInput : null,
        {justifyContent: 'flex-start'},
        props.style,
      ]}>
      {isSearch && (
        <>
          <Icon
            name={'Search'}
            width={20}
            height={20}
            fill={AppStylesV2.content_paragraph}
          />
          <PageSpace size={4} isHorizontal={true} />
        </>
      )}
      <TextInput
        onChangeText={onChange}
        style={[
          style.input,
          SharedStyle.textStyle,
          {
            color: isInvalid
              ? AppStylesV2.content_negative
              : AppStylesV2.content_body,
            justifyContent: 'flex-start',
          },
        ]}
        placeholder={placeholder}
        placeholderTextColor={
          isInvalid
            ? AppStylesV2.content_negative
            : AppStylesV2.content_paragraph
        }
        ref={inputRef}
        {...props}
      />
      {withClear === true && (
        <TouchableOpacity
          hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}
          onPress={clear}
          style={{
            position: 'absolute',
            right: 10,
          }}>
          <Icon
            name={'CircleCross2'}
            width={22}
            height={22}
            fill={AppStylesV2.content_paragraph}
            style={{}}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      height: 62,
      ...AppStylesV2.shadow(),
      backgroundColor: AppStylesV2.background_light,
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
    },
    Input: {
      textAlign: 'left',
      paddingLeft: AppStylesV2.page_padding - 10,
    },
  });
