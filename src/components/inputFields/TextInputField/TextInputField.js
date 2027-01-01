// @flow
import React, {useState} from 'react';
import {
  Animated,
  TextInput,
  View,
  TouchableOpacity,
  I18nManager,
} from 'react-native';
import styles from './style';
import Text from '../../Text';
import {Util} from 'urpay/utils';
import {
  FieldLabelStyle,
  SharedStyles,
  StyleFieldBasedOnProps,
} from '../_sharedStyle';
import Icon from '../../Icons';
import getTestId from 'urpay/utils/getTestId';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type InputFieldProps = {
  forwardRef?: any, //this will be used to get the ref from parent
  nextAutoSelectedRef?: any, //this will be used to auto select the next ref
  label: string,
  name: string,
  form?: any,
  field?: any,
  value?: string,
  leftPadding?: number,
  styleType: 1 | 2 | 3 | 4,
  multiline?: boolean,
  numberOfLines?: number,
  cursorColor?: string,
  /*it will return if the field is valid and the formatted string,
    in case of invalid(false) we don't have to update currentInputValue
    */
  fieldFormatter?: (value: string, prevValue: string) => string | false,
  blurOnSubmit?: boolean,
  placeholder: String,
  onChange?: (value: string) => void,
  onFocusOut: (name: string) => void,
  onFocus: () => void,
  onSubmitEditing?: () => void,
  type: 'text' | 'password' | 'number' | 'action',
  validationMessage: string,
  promoValid?: boolean,
  disabled?: boolean,
  initialValue?: string,
  keyboardType:
    | 'default'
    | 'numeric'
    | 'email-address'
    | 'phone-pad'
    | 'number-pad',
  maxLength?: Number,
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send' | string,
  style?: any,
  inputFieldStyle?: any,
  childStyle?: any,
  showErrorMsg?: boolean,
  labelStyle?: any,
  // promo
  actionTxt?: any,
  actionDisabled?: boolean,
  actionStyle?: any,
  applyMethod?: any,
  showLength?: boolean,
  showMaxLength?: boolean,
  currency?: string,
};

const InputField = ({type = 'text', editable = true, styleType = 1, keyboardType = 'default', initialValue = '', returnKeyType = 'done', multiline = false, numberOfLines = 1, blurOnSubmit = true, showErrorMsg = true, ...props}: InputFieldProps): * => {
  const SharedStyle = useStyle(SharedStyles);
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const [isFocused, handleFocus] = useState(false);
  const currentInputValue = React.useRef('');
  const [password, setPassword] = useState(false);
  const [icon, setIcon] = useState(null);

  React.useEffect(() => {
    if (type === 'password') {
      setPassword(true);
      setIcon('ShowPassword');
    }
  }, []);

  const isTouched =
    Util.Functions.Resolve(props?.field?.name, props?.form?.touched) === true;
  const errors = Util.Functions.Resolve(
    props?.field?.name,
    props?.form?.errors
  );

  const actionPass = () => {
    setPassword(!password);
    if (icon === 'ShowPassword') {
      setIcon('HidePassword');
    } else {
      setIcon('ShowPassword');
    }
  };
  const actionApply = () => {
    props.applyMethod();
  };

  const onBlur = React.useCallback((e) => {
    if (props.form) {
      props.form.handleBlur(props.field.name)(e);
    }
    if (props.onFocusOut) {
      props.onFocusOut();
    }

    handleFocus(false);
  }, []);

  const onFocus = React.useCallback(() => {
    if (props.onFocus) {
      props.onFocus();
    }
    handleFocus(true);
  }, []);

  const handleText = (newValue) => {
    newValue = Util.Functions.ConvertDigitsToArabic(newValue);
    const hasFormat = typeof props.fieldFormatter === 'function';
    let formattedValue;
    //check if we have formatted function
    if (hasFormat) {
      formattedValue = props.fieldFormatter(
        newValue,
        currentInputValue.current
      );
      //check if the input value is correct if not return the previous value;
      if (formattedValue === false) {
        return currentInputValue.current;
      }
    } else {
      formattedValue = newValue;
    }

    if (props.form) {
      props.form.handleChange(props.field.name)(formattedValue);
      if (typeof props.onChange === 'function') {
        props.onChange(formattedValue);
      }
    } else {
      props.onChange(formattedValue);
    }
    currentInputValue.current = newValue;
  };

  const isFieldDisabled = React.useCallback(() => {
    if (props.form) {
      return props.form.isSubmitting === true || props.disabled === true;
    } else {
      return props.disabled === true;
    }
  }, [props.form, props.disabled]);

  /**
   * Style input field
   * @returns {[*]}
   */
  const textInputStyle = () => {
    const isInvalid =
      props?.validationMessage?.length > 0 ||
      (props.form &&
        errors &&
        (isTouched === true || props.form.submitCount > 0));
    const isPhoneField = false;
    return StyleFieldBasedOnProps(
      isFocused,
      styleType,
      props?.promoValid ? false : isInvalid,
      isPhoneField,
      props.disabled === true,
      SharedStyle
    );
  };

  const getLabelStyleFromType = () => {
    return FieldLabelStyle(styleType);
  };

  const fieldValue = () => {
    if (props.value) {
      return props.value;
    }
    return props.field ? props.field.value : props.value;
  };

  const onSubmitEditing = () => {
    if (typeof props.nextAutoSelectedRef?.current?.focus === 'function') {
      props.nextAutoSelectedRef.current.focus();
    }
    if (typeof props.onSubmitEditing === 'function') {
      props.onSubmitEditing();
    }
  };
  /* Fill 1 */

  return (
    <Animated.View style={[props.style]}>
      {props.label && (
        <Text
          size={5}
          weight={'regular'}
          style={[
            SharedStyle.label,
            getLabelStyleFromType(),
            props.labelStyle,
          ]}>
          {props.label}
        </Text>
      )}
      <View style={{justifyContent: 'center'}}>
        <View
          style={[
            {
              alignItems: 'center',
              justifyContent: 'center',
              position: 'absolute',
              marginLeft: 5,
              zIndex: 10,
              elevation: 1,
            },
            props.childStyle,
          ]}>
          {props.children}
        </View>
        <View
          style={[
            textInputStyle(),
            props.inputFieldStyle,
            {paddingStart: props.leftPadding ? props.leftPadding : 5},
          ]}>
          <TextInput
            {...getTestId(`input-filed-${props?.field?.name || props?.name}`)}
            defaultValue={initialValue}
            allowFontScaling={false}
            spellCheck={false}
            ref={props.forwardRef}
            value={fieldValue()}
            onChangeText={handleText}
            placeholder={props.placeholder}
            style={[
              props.inputFieldStyle,
              {
                textAlign: I18nManager.isRTL ? 'right' : 'left',
                textAlignVertical: multiline ? 'top' : null,
                color: AppStylesV2.content_heading,
              },
            ]}
            placeholderTextColor={AppStylesV2.content_paragraph}
            onFocus={onFocus}
            onBlur={onBlur}
            onSubmitEditing={onSubmitEditing}
            blurOnSubmit={blurOnSubmit}
            multiline={multiline}
            numberOfLines={numberOfLines}
            secureTextEntry={type?.password === true}
            editable={!isFieldDisabled()}
            keyboardType={keyboardType}
            maxLength={props.maxLength}
            selectionColor={props.cursorColor || AppStylesV2.button_primary}
            returnKeyType={returnKeyType}
          />
          {props.showLength === true && (
            <Text
              style={{position: 'absolute', bottom: 5, right: 10}}
              color={AppStylesV2.content_paragraph}>
              {props.value?.toString()?.length ??
                props.field?.value?.toString()?.length ??
                0}
              /{props.maxLength ?? 0}
            </Text>
          )}
        </View>
        {type === 'password' ? (
          <TouchableOpacity onPress={actionPass} style={style.iconContainer}>
            <Icon
              name={`${icon}`}
              height={20}
              width={20}
              fill={AppStylesV2.content_secondary}
            />
          </TouchableOpacity>
        ) : type === 'action' ? (
          <TouchableOpacity
            disabled={props.actionDisabled}
            onPress={actionApply}
            style={[
              style.actionContainer,
              {
                padding: 14,
                marginRight: -8,
                backgroundColor: AppStylesV2.background_light,
                borderRadius: 10,
              },
            ]}>
            <Text size={5} weight={'regular'} style={props.actionStyle}>
              {props.actionTxt}
            </Text>
          </TouchableOpacity>
        ) : null}
        {props.currency ? (
          <Text
            color={AppStylesV2.content_paragraph}
            size={4}
            weight={'light'}
            style={{
              position: 'absolute',
              paddingHorizontal: 5,
              textAlign: 'right',
              right: 10,
              bottom: 14,
            }}>
            {props.currency}
          </Text>
        ) : null}
        {props.withIcon && (
          <TouchableOpacity
            onPress={props.icon.action}
            style={style.iconContainer}>
            <Icon
              name={props.icon.name}
              height={20}
              width={20}
              fill={AppStylesV2.content_secondary}
            />
          </TouchableOpacity>
        )}
        {props.showMaxLength ? (
          <Text color={'grey'} style={style.maxLength}>
            {fieldValue()?.length ?? 0}/{props.maxLength}
          </Text>
        ) : null}
      </View>

      {props.form &&
      errors &&
      showErrorMsg &&
      (isTouched === true || props.form.submitCount > 0) ? (
        <Text size={3} weight={'light'} style={[SharedStyle.errorMessage]}>
          {errors}
        </Text>
      ) : props.validationMessage ? (
        <Text
          size={3}
          weight={'light'}
          style={[
            props?.promoValid
              ? SharedStyle.successMessage
              : SharedStyle.errorMessage,
          ]}>
          {props.validationMessage}
        </Text>
      ) : null}
    </Animated.View>
  );
};
export default InputField;
