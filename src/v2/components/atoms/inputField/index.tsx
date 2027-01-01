import React, {
  useState,
  useRef,
  useCallback,
  useMemo,
  useEffect,
  useImperativeHandle,
  forwardRef,
} from 'react';
import {
  Animated,
  TextInput,
  Pressable,
  Text,
  ViewStyle,
  StyleProp,
  TextInputProps,
  TextStyle,
} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Icon from '../media/icon';
import {useStyle} from 'src/Theme/useStyle';
import {FIELD_STATE_TYPES} from './constants';
import styles from './styles';
import InputFieldHint from '../inputFieldHint';
import {useTranslation} from 'react-i18next';
import View from '../view';
import {LabelTranslationType} from '../text';
import SubTitle from '../subTitle';
import {Util} from "src/util";

const NUMERIC_KEYBOARD_TYPES = new Set([
  'numeric',
  'number-pad',
  'decimal-pad',
  'phone-pad',
]);

interface IInputFieldProps extends Omit<TextInputProps, 'placeholder'> {
  value?: string;
  onTextChange?: (value: string) => void;
  placeholder?: LabelTranslationType;
  disabled?: boolean;
  errorKey?: string;
  successKey?: string;
  inputHintKey?: LabelTranslationType;
  showHintWithError?: boolean;
  preElement?: React.ReactNode;
  endElement?: React.ReactNode;
  startIconName?: string;
  endIconName?: string;
  onEndIconPress?: () => void;
  secureText?: boolean;
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  form?: any;
  field?: any;
  onFocus?: () => void;
  onBlur?: () => void;
  forceFocus?: boolean;
  inputHeight?: number;
  onFieldPress?: () => void;
  skeleton?: boolean;
  fieldFormatter?: (value: string) => string;
  withAnimation?: boolean;
}

export interface InputFieldRef {
  focus: () => void;
  blur: () => void;
  setValue: (value: string) => void;
  clear: () => void;
}

const InputField = forwardRef<InputFieldRef, IInputFieldProps>((props, ref) => {
  const {
    value,
    onTextChange,
    placeholder,
    disabled = false,
    errorKey,
    successKey,
    inputHintKey,
    showHintWithError = false,
    preElement,
    endElement,
    startIconName,
    endIconName,
    onEndIconPress,
    secureText,
    style,
    inputStyle,
    containerStyle,
    form,
    field,
    onFocus,
    onBlur,
    forceFocus,
    multiline = false,
    numberOfLines = 1,
    keyboardType,
    inputHeight = 62,
    maxLength,
    onContentSizeChange,
    onFieldPress,
    skeleton,
    fieldFormatter,
    withAnimation = true,
    ...textInputProps
  } = props;

  // State and Refs
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [localTouched, setLocalTouched] = useState(false);
  const animatePlaceHolder = useRef(new Animated.Value(0)).current;
  const [showPlaceholder, setShowPlaceholder] = useState(false);

  const viewStyle = useStyle(styles);
  const inputValue = value || field?.value || '';
  const hasValue = Boolean(inputValue);

  const usingForm = !!form && !!field?.name;
  const {t} = useTranslation();
  // Animation Functions
  const animatePlaceHolderTop = useCallback(() => {
    Animated.timing(animatePlaceHolder, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    setShowPlaceholder(true);
  }, [animatePlaceHolder, hasValue]);

  const animatePlaceHolderBottom = useCallback(() => {
    setShowPlaceholder(false);
    Animated.timing(animatePlaceHolder, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [hasValue, animatePlaceHolder]);

  const animStyle = useMemo(
    () => ({
      transform: [
        {
          translateY: animatePlaceHolder.interpolate({
            inputRange: [0, 1],
            outputRange: multiline ? [9, -4] : [9, 0],
          }),
        },
      ],
    }),
    [animatePlaceHolder, isFocused, multiline]
  );

  // Memoized Values and Derived State
  const combinedError = useMemo(
    () => errorKey || (usingForm ? form.errors?.[field.name] : '') || '',
    [errorKey, form, field, usingForm]
  );

  const isTouchedOrSubmitted = useMemo(
    () =>
      usingForm
        ? form.touched?.[field.name] || form.submitCount > 0
        : localTouched,
    [usingForm, form, field, localTouched]
  );

  const isInvalid = useMemo(
    () => Boolean(combinedError) && isTouchedOrSubmitted,
    [combinedError, isTouchedOrSubmitted]
  );

  const currentState = useMemo(
    () =>
      disabled
        ? FIELD_STATE_TYPES.DISABLED
        : isFocused
          ? FIELD_STATE_TYPES.FOCUSED
          : isInvalid
            ? FIELD_STATE_TYPES.ERROR
            : successKey && isTouchedOrSubmitted
              ? FIELD_STATE_TYPES.SUCCESS
              : FIELD_STATE_TYPES.DEFAULT,
    [disabled, isFocused, isInvalid, successKey, isTouchedOrSubmitted]
  );
  const containerStyles = useMemo(
    () => [
      viewStyle.container,
      viewStyle[currentState],
      multiline && {minHeight: inputHeight},
      containerStyle,
    ],
    [viewStyle, currentState, multiline, inputHeight]
  );

  const endIconButtonStyle = useMemo(
    () => [
      viewStyle.iconButton,
      endElement
        ? viewStyle.iconButtonWithEndElement
        : viewStyle.iconButtonWithoutEndElement,
    ],
    [endElement, viewStyle]
  );

  const hintData = useMemo(() => {
    if (isInvalid && combinedError) {
      return [
        {
          textKey: combinedError,
          type: FIELD_STATE_TYPES.ERROR,
        },
        ...(showHintWithError && inputHintKey
          ? [
              {
                textKey: inputHintKey,
                type: FIELD_STATE_TYPES.DEFAULT,
              },
            ]
          : []),
      ];
    }

    if (successKey && isTouchedOrSubmitted && !isInvalid) {
      return [
        {
          textKey: successKey,
          type: FIELD_STATE_TYPES.SUCCESS,
        },
      ];
    }
    if (inputHintKey) {
      return [
        {
          textKey: inputHintKey,
          type: FIELD_STATE_TYPES.DEFAULT,
        },
      ];
    }
    return [];
  }, [
    isInvalid,
    combinedError,
    successKey,
    isTouchedOrSubmitted,
    inputHintKey,
    showHintWithError,
  ]);

  const floatingLabelColor = useCallback(
    (isInput: boolean) =>
      disabled
        ? viewStyle.disabledColor
        : isFocused
          ? isInput
            ? viewStyle.headingColor
            : viewStyle.placeholderColor
          : currentState === FIELD_STATE_TYPES.ERROR
            ? viewStyle.errorColor
            : viewStyle.headingColor,
    [disabled, isFocused, currentState, viewStyle]
  );

  const computedInputStyle = useMemo(
    () => [
      withAnimation ? viewStyle.input : viewStyle.defaultInput,
      multiline && viewStyle.multiLineContent,
      {color: floatingLabelColor(true)},
      inputStyle,
    ],
    [viewStyle, floatingLabelColor, inputStyle, multiline]
  );

  // Callbacks and Handlers
  const handleTextChange = useCallback(
    (text: string) => {
      if (maxLength && text.length > maxLength) {
        text = text.slice(0, maxLength);
      }
      if (keyboardType && NUMERIC_KEYBOARD_TYPES.has(keyboardType)) {
        text = Util.Functions.ConvertArabicNumberToEnglish(text);
      }
      if (typeof fieldFormatter === 'function') {
        text = fieldFormatter(text);
      }
      onTextChange?.(text);
      if (usingForm) {
        form.setFieldValue(field.name, text);
      }
    },
    [
      maxLength,
      onTextChange,
      form,
      field,
      usingForm,
      keyboardType,
      fieldFormatter,
    ]
  );

  const handleFocus = useCallback(() => {
    if (disabled) {
      return;
    }
    animatePlaceHolderTop();
    setIsFocused(true);
    onFocus?.();
  }, [disabled, onFocus, animatePlaceHolderTop]);

  const handleBlur = useCallback(() => {
    animatePlaceHolderBottom();
    setIsFocused(false);
    setLocalTouched(true);
    onBlur?.();
    if (usingForm) {
      form.setFieldTouched(field.name, true);
    }
  }, [animatePlaceHolderBottom, onBlur, form, field, usingForm]);

  const handleFieldPress = useCallback(() => {
    if (disabled) return;
    inputRef.current?.focus();
    setIsFocused(true);
    animatePlaceHolderTop();
    onFieldPress?.();
  }, [disabled, onFieldPress, handleFocus]);

  const handleSetValue = useCallback(
    (newValue: string) => {
      handleTextChange(newValue);
    },
    [handleTextChange]
  );

  const handleClear = useCallback(() => {
    handleTextChange('');
  }, [handleTextChange]);

  // Effects
  useEffect(() => {
    if (forceFocus) {
      inputRef.current?.focus();
    }
  }, [forceFocus]);

  useEffect(() => {
    if (hasValue || isFocused) {
      animatePlaceHolderTop();
    } else {
      animatePlaceHolderBottom();
    }
  }, [hasValue, isFocused, animatePlaceHolderTop, animatePlaceHolderBottom]);

  // Imperative Handle
  useImperativeHandle(ref, () => ({
    focus: () => {
      if (!disabled) {
        inputRef.current?.focus();
        handleFocus();
      }
    },
    blur: () => {
      inputRef.current?.blur();
      handleBlur();
    },
    setValue: (value: string) => {
      handleSetValue(value);
    },
    clear: () => {
      handleClear();
    },
  }));

  // Render
  const isFieldDisabled = disabled || form?.isSubmitting;

  const placeholderText = useMemo(() => {
    if (placeholder) {
      return typeof placeholder === 'string' ? placeholder : t(placeholder.key);
    }
    return '';
  }, [placeholder, t]);

  const combindeHeight = useMemo(() => {
    return [viewStyle.wrapper, {minHeight: inputHeight}];
  }, [viewStyle.wrapper, inputHeight]);

  return (
    <View style={style} skeleton={skeleton}>
      <View style={combindeHeight}>
        {preElement && <View style={viewStyle.startElement}>{preElement}</View>}
        <Pressable
          onPress={handleFieldPress}
          style={containerStyles}
          disabled={isFieldDisabled}>
          <View
            style={
              multiline
                ? viewStyle.multiLineInputContent
                : viewStyle.inputContent
            }>
            {startIconName && (
              <View style={viewStyle.startIcon}>
                <Icon
                  name={startIconName}
                  height={20}
                  width={20}
                  fill={viewStyle.contentColor}
                />
              </View>
            )}

            <View style={viewStyle.inputContainer}>
              {(inputValue || isFocused) &&
                withAnimation &&
                !!placeholderText && (
                  <Animated.View
                    style={[animStyle, viewStyle.floatingPlaceholder]}>
                    <Animated.Text
                      style={[
                        viewStyle.label,
                        {
                          fontSize: animatePlaceHolder.interpolate({
                            inputRange: [0, 1],
                            outputRange: [16, 10],
                          }),
                          color: floatingLabelColor(false),
                        },
                      ]}>
                      {placeholderText}
                    </Animated.Text>
                  </Animated.View>
                )}
              <TextInput
                ref={inputRef}
                value={inputValue}
                onChangeText={handleTextChange}
                placeholder={!showPlaceholder ? placeholderText : undefined}
                style={computedInputStyle}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onContentSizeChange={onContentSizeChange}
                editable={!isFieldDisabled}
                secureTextEntry={secureText}
                multiline={multiline}
                numberOfLines={numberOfLines}
                keyboardType={keyboardType}
                maxLength={maxLength}
                autoCorrect={false}
                {...textInputProps}
                // autoComplete="off"  
                // spellCheck={false}  
                // importantForAutofill="no"
                placeholderTextColor={
                  disabled ? viewStyle.disabledColor : viewStyle.headingColor
                }
              />
            </View>

            {endIconName && (
              <TouchableOpacity
                onPress={onEndIconPress}
                style={endIconButtonStyle}>
                <Icon
                  name={endIconName}
                  height={20}
                  width={20}
                  fill={viewStyle.contentColor}
                />
              </TouchableOpacity>
            )}

            {endElement && (
              <View style={viewStyle.endElement}>{endElement}</View>
            )}
          </View>
        </Pressable>
      </View>

      {hintData.length > 0 && (
        <View
          style={[
            viewStyle.hintContainer,
            hintData.length > 1 && viewStyle.hintList,
          ]}>
          {hintData.map((hint, index) => (
            <InputFieldHint
              key={`${hint.type}-${index}`}
              type={hint.type}
              label={hint.textKey}
            />
          ))}
        </View>
      )}
      {multiline && maxLength && inputValue.length >= maxLength * 0.8 && (
        <SubTitle
          style={viewStyle.counter}
          label={`${inputValue.length}/${maxLength}`}
          textSize="XS"
        />
      )}
    </View>
  );
});

export default React.memo(InputField);
