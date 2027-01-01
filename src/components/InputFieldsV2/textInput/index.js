// @flow
import React, { useCallback, useMemo, useState } from 'react';
import {
  Animated,
  I18nManager,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';

import Text from '../../TextV2';
import { SharedStyles, StyleFieldBasedOnProps } from '../_sharedStyle';
import Icon from '../../IconsV2';
import Button from '../../ButtonV2';
import { ActivityIndicator } from '../../ActivityIndicator';
import style from './style';
import { Util } from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import { BottomHint } from '../bottomHint';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import type { ViewStyle } from 'react-native/Libraries/StyleSheet/StyleSheet';
import languageUtil from 'urpay/utils/languageUtil';

export type InputFieldProps = {
  forwardRef?: any, //this will be used to get the ref from parent
  nextAutoSelectedRef?: any, //this will be used to auto select the next ref
  label: string,
  name?: string,
  form?: any,
  field?: any,
  value?: string,
  leftPadding?: number,
  multiline?: boolean,
  numberOfLines?: number,
  cursorColor?: string,
  /*it will return if the field is valid and the formatted string,
      in case of invalid(false) we don't have to update currentInputValue
      */
  fieldFormatter?: (value: string, prevValue: string) => string | false,
  blurOnSubmit?: boolean,
  placeholder?: String,
  onChange?: (value: string) => void,
  onFocusOut?: (name: string) => void,
  onFocus?: () => void,
  onSubmitEditing?: () => void,
  type?: 'text' | 'password' | 'number' | 'mobile' | 'amount' | 'withRightIcon',
  validationMessage?: string,
  disabled?: boolean,
  ignoreDisabledStyle?: boolean,
  initialValue?: string,
  keyboardType?:
    | 'default'
    | 'numeric'
    | 'email-address'
    | 'phone-pad'
    | 'number-pad',
  maxLength?: Number,
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send' | string,
  style?: any,
  inputFieldStyle?: any,
  inputTextFieldStyle?: any,
  childStyle?: any,
  showErrorMsg?: boolean,
  labelStyle?: any,
  labelViewStyle?: ViewStyle,
  showLength?: boolean,
  button?: {
    label: string,
    action: () => any,
    icon?: string,
    style?: any,
    fontStyle?: TextStyle,
    type: string,
    disabled?: Boolean,
  },
  inputTip?: string,
  isPersistentTip?: boolean,
  inputContainerStyle?: any,
  withFocus?: boolean,
  rightIcon?: Object,
  loading?: boolean,
  labelAsPlaceHolder?: boolean,
  labelAsPlaceHolderMarginTop?: number,
  contextMenuHidden?: Boolean,
  inputFlex?: number,
  placeholderTextColor?: string,
  hideCurrency?: boolean,
  fromSadaFlow?: boolean,
  autoFocus?: boolean,
  labelColor?: string,
  successMessage?: string,
  isViewOnly?: boolean,
};

const InputField = ({
  type = 'text',
  editable = true,
  styleType = 1,
  keyboardType = 'default',
  returnKeyType = 'done',
  multiline = false,
  numberOfLines = 1,
  blurOnSubmit = true,
  showLength = false,
  contextMenuHidden = false,
  fromSadaFlow = false,
  ...props
}: InputFieldProps): * => {
  const { AppStylesV2 } = useTheme();
  const SharedStyle = useStyle(SharedStyles);
  const [isFocused, handleFocus] = useState(false);
  const { t } = useTranslation();
  const currentInputValue = React.useRef('');
  const [password, setPassword] = useState(false);
  const [icon, setIcon] = useState(null);
  const moveText = React.useRef(new Animated.Value(0)).current;
  const inputRef = props.inputRef ?? React.useRef();
  const [showPlaceholder, setShowPlaceholder] = React.useState(false);
  const [labelNumberOfLines, setLabelNumberOfLines] = useState(1);

  React.useEffect(() => {
    if (props.withFocus) {
      inputRef.current?.focus();
    }
    if (type === 'password') {
      setPassword(true);
      setIcon('ShowPassword');
    }
  }, [props.withFocus, type]);

  React.useEffect(() => {
    focusWhenInitialValue();
  }, [props.field?.value, props.initialValue, props.value, isFocused]);

  const focusWhenInitialValue = () => {
    if (
      props.field?.value?.length ||
      props.initialValue?.length ||
      props.value?.length ||
      isFocused
    ) {
      //currentInputValue.current = props.field.value;
      moveTextTop();
    }
  };
  const isTouched =
    Util.Functions.Resolve(props?.field?.name, props?.form?.touched) === true;
  const errors = Util.Functions.Resolve(
    props?.field?.name,
    props?.form?.errors
  );

  const onBlur = React.useCallback(
    (e) => {
      if (currentInputValue.current === '') {
        moveTextBottom();
      }
      if (props.form) {
        props.form.handleBlur(props.field?.name)(e);
      }
      if (props.onFocusOut) {
        props.onFocusOut(props.value ?? '');
      }
      handleFocus(false);
    },
    [props.onFocusOut, props.form, props.field?.name, props.value]
  );

  const onFocus = React.useCallback(() => {
    if (props.onFocus) {
      props.onFocus();
    }
    handleFocus(true);
  }, []);

  const mobileFormat = (newValue) => {
    let ele = newValue.split('-').join('');
    if (ele.length > 0) {
      ele = ele.replace(/(\d{3})(\d)/i, '$1-$2');
    }
    return ele;
  };

  const handleText = React.useCallback(
    (newValue) => {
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
      }
      // else if (type === 'mobile') {
      //   formattedValue = mobileFormat(newValue)
      // }
      else {
        formattedValue = newValue;
      }
      if (props.form) {
        props.form.handleChange(props.field.name)(formattedValue);
      }
      if (typeof props.onChange === 'function') {
        props.onChange(formattedValue);
      }
      currentInputValue.current = newValue;
    },
    [props.fieldFormatter]
  );

  const isFieldDisabled = React.useCallback(() => {
    if (props.form) {
      return props.form.isSubmitting === true || props.disabled === true;
    } else {
      return props.disabled;
    }
  }, [props.form, props.disabled]);

  const isInvalid =
    props?.validationMessage?.length > 0 ||
    (props.form &&
      errors &&
      (isTouched === true || props.form.submitCount > 0));
  /**
   * Style input field
   * @returns {[*]}
   */
  const textInputStyle = () => {
    return StyleFieldBasedOnProps(
      isFocused,
      isInvalid,
      props.disabled === true && !props.ignoreDisabledStyle,
      SharedStyle
    );
  };

  /**
   * Color of label
   */
  const textInputLabelColor = () => {
    let labelColor = useMemo(
      () =>
        (labelColor = isInvalid
          ? { color: AppStylesV2.content_negative }
          : labelAnimationColor),
      [isInvalid]
    );
    return labelColor;
  };

  /**
   * Color of text
   */

  const textInputColor = () => {
    let labelColor = useMemo(
      () =>
        (labelColor = isInvalid
          ? AppStylesV2.content_negative
          : props.disabled
          ? AppStylesV2.content_disabled
          : AppStylesV2.content_body),
      [isInvalid]
    );
    return labelColor;
  };

  const moveTextTop = () => {
    Animated.timing(moveText, {
      toValue: 1,
      duration: 180,
      useNativeDriver: false,
    }).start();
    setShowPlaceholder(true);
  };

  const moveTextBottom = () => {
    if (props?.value?.length) {
      return;
    }
    setShowPlaceholder(false);
    Animated.timing(moveText, {
      toValue: 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  const animStyle = {
    transform: [
      {
        translateY: moveText.interpolate({
          inputRange: [0, 1],
          outputRange: [labelNumberOfLines === 1 ? 9 : -2, 0],
        }),
      },
    ],
  };

  const labelAnimationColor = {
    color: moveText.interpolate({
      inputRange: [0, 1],
      outputRange: [AppStylesV2.content_heading, AppStylesV2.content_paragraph],
    }),
  };
  const labelAnimationSize = {
    fontSize: moveText.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 10],
    }),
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

  const onLabelLayout = (event: any) => {
    setLabelNumberOfLines(event.nativeEvent?.lines?.length || 1);
  };
  /* Fill 1 */

  const getHintData = () => {
    if (
      props.form &&
      errors &&
      props.showErrorMsg &&
      (isTouched === true || props.form.submitCount > 0)
    ) {
      return {
        message: errors,
        color: AppStylesV2.content_negative,
        icon: 'CircleInfo',
      };
    } else if (props.validationMessage) {
      return {
        message: props.validationMessage,
        color: AppStylesV2.content_negative,
        icon: 'CircleInfo',
      };
    } else if (props.successMessage) {
      return {
        message: props.successMessage,
        color: AppStylesV2.content_positive,
        icon: 'TickCircle',
      };
    } else if (
      (isFocused || props.isPersistentTip) &&
      (props.inputTip || type === 'mobile')
    ) {
      return {
        message: props.inputTip,
        color: AppStylesV2.content_paragraph,
        icon: 'CircleInfo',
      };
    } else {
      return null;
    }
  };
  const renderCurrency = useCallback(
    () =>
      type === 'amount' ? (
        <Text
          style={[
            props.inputFieldStyle,
            {
              paddingVertical: 2,
              marginTop: props?.fromSadaFlow ? 0 : 16,
              display: props.hideCurrency ? 'none' : undefined,
            },
          ]}
          size={'14'}
          align={I18nManager.isRTL ? 'right' : 'left'}
          weight={'light'}
          color={textInputColor()}
        >
          {t('general.sar')}
        </Text>
      ) : null,
    [props.hideCurrency, props?.fromSadaFlow, type]
  );

  return (
    <View
      style={[{ marginBottom: 5 }, props.inputContainerStyle]}
      pointerEvents={props.isViewOnly ? 'none' : 'auto'}
    >
      <TouchableOpacity
        {...getTestId(`input-container-${props?.field?.name || props?.name}`)}
        activeOpacity={1}
        onPress={() => {
          if (isFieldDisabled()) {
            return;
          }
          inputRef.current.focus();
        }}
        style={[textInputStyle(), props.style]}
      >
        {!!props.label && (
          <Animated.View style={[animStyle, props.labelViewStyle]}>
            <Animated.Text
              onTextLayout={onLabelLayout}
              style={[
                SharedStyle.label,
                textInputLabelColor(),
                labelAnimationSize,
                {
                  position: 'absolute',
                  textAlign: 'left',
                  color: AppStylesV2.content_heading,
                },
              ]}
            >
              {props.label}
            </Animated.Text>
          </Animated.View>
        )}
        <View style={{ justifyContent: 'center' }}>
          <View
            style={[
              {
                alignItems: 'center',
                justifyContent: 'center',
                position: 'absolute',
                //marginLeft: 5,
                zIndex: 10,
                elevation: 1,
                top: 14,
              },
              props.childStyle,
            ]}
          >
            {props.children}
          </View>
          <View
            style={[
              props.inputFieldStyle,
              {
                paddingStart: props.leftPadding ? props.leftPadding : 1,
                flexDirection: 'row',
              },
            ]}
          >
            {!languageUtil.isRTL() && renderCurrency()}
            <TextInput
              {...getTestId(
                `input-direct-${props?.field?.name || props?.name}`
              )}
              defaultValue={props.initialValue}
              allowFontScaling={false}
              spellCheck={false}
              ref={inputRef}
              value={fieldValue()}
              onChangeText={handleText}
              placeholder={
                !showPlaceholder
                  ? undefined
                  : props.labelAsPlaceHolder
                  ? props.placeholder
                  : null
              }
              style={[
                SharedStyle.textStyle,
                props.inputFieldStyle,
                {
                  fontSize: 16,
                  padding: 0,
                  marginTop: props.labelAsPlaceHolder
                    ? props?.labelAsPlaceHolderMarginTop ?? 0
                    : 16,
                  color: textInputColor(),
                  textAlign: I18nManager.isRTL ? 'right' : 'left',
                  textAlignVertical: multiline ? 'top' : null,
                  flex: Number.isInteger(props.inputFlex) ? props.inputFlex : 1,
                },
                props.inputTextFieldStyle,
              ]}
              placeholderTextColor={
                isInvalid
                  ? AppStylesV2.content_negative
                  : props.placeholderTextColor
                  ? props.placeholderTextColor
                  : AppStylesV2.content_paragraph
              }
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
              selectionColor={
                props.cursorColor || AppStylesV2.content_paragraph
              }
              returnKeyType={returnKeyType}
              contextMenuHidden={contextMenuHidden}
              autoFocus={props.autoFocus}
              selection={props.selection}
            />

            {languageUtil.isRTL() && renderCurrency()}

            {showLength === true && (
              <Text
                style={{ position: 'absolute', bottom: 0, right: 0 }}
                color={AppStylesV2.content_paragraph}
              >
                {props.value?.toString()?.length ??
                  props.field?.value?.toString()?.length ??
                  0}
                /{props.maxLength ?? 0}
              </Text>
            )}
          </View>
          {type === 'withRightIcon' ? (
            <TouchableOpacity
              {...getTestId(
                `input-direct-second-${props.rightIcon?.name || props?.name}`
              )}
              onPress={props.rightIcon?.action}
              style={style.iconContainer}
            >
              <Icon
                name={props.rightIcon?.name}
                height={20}
                width={20}
                fill={props.rightIcon?.fill ?? AppStylesV2.primary}
              />
            </TouchableOpacity>
          ) : null}
        </View>
        {props.button !== undefined && (
          <View style={{ position: 'absolute', right: 10 }}>
            {props.loading ? (
              <ActivityIndicator />
            ) : (
              <Button
                size={'small'}
                disabled={
                  fieldValue()?.trim()?.length === 0 || props?.button?.disabled
                }
                label={props?.button?.label}
                icon={props?.button?.icon}
                type={props.button?.type}
                style={[props.button?.style]}
                fontStyle={[props.button?.fontStyle]}
                action={props?.button?.action}
              />
            )}
          </View>
        )}
      </TouchableOpacity>
      {getHintData() && (
        <BottomHint
          message={getHintData()?.message}
          color={getHintData()?.color}
          icon={getHintData()?.icon}
        />
      )}
    </View>
  );
};
export default InputField;
