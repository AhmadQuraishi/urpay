import React, {forwardRef, useState, useCallback, useMemo} from 'react';
import {
  ViewStyle,
  StyleProp,
  TextInputProps,
  NativeSyntheticEvent,
  TextInputContentSizeChangeEventData,
} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import InputField, {InputFieldRef} from '../inputField';

interface ITextAreaProps extends TextInputProps {
  value?: string;
  onTextChange?: (value: string) => void;
  placeholder: string;
  disabled?: boolean;
  errorKey?: string;
  successKey?: string;
  inputHintKey?: string;
  form?: any;
  field?: any;
  onFocus?: () => void;
  onBlur?: () => void;
  forceFocus?: boolean;
  numberOfLines?: number;
  minHeight?: number;
  maxLines?: number;
  maxLength?: number;
  style?: StyleProp<ViewStyle>;
  skeleton?: boolean;
}

const TextAreaField = forwardRef<InputFieldRef, ITextAreaProps>(
  (props, ref) => {
    const {
      value,
      onTextChange,
      placeholder,
      disabled,
      errorKey,
      successKey,
      inputHintKey,
      form,
      field,
      onFocus: propsOnFocus,
      onBlur: propsOnBlur,
      forceFocus,
      numberOfLines = 2,
      minHeight = 80,
      maxLines = 6,
      maxLength,
      style,
      skeleton,
      ...textInputProps
    } = props;

    const viewStyle = useStyle(styles);
    const [inputHeight, setInputHeight] = useState(minHeight);
    const [isFocused, setIsFocused] = useState(false);

    const handleContentSizeChange = useCallback(
      (e: NativeSyntheticEvent<TextInputContentSizeChangeEventData>) => {
        const lineHeight = 24;
        const maxHeight = maxLines ? lineHeight * maxLines : minHeight * 2;
        const newHeight = Math.min(
          Math.max(e.nativeEvent.contentSize.height, minHeight),
          maxHeight
        );
        setInputHeight(newHeight);
      },
      [maxLines, minHeight]
    );

    const handleFocus = useCallback(() => {
      setIsFocused(true);
      propsOnFocus?.();
    }, [propsOnFocus]);

    const handleBlur = useCallback(() => {
      setIsFocused(false);
      propsOnBlur?.();
    }, [propsOnBlur]);

    const textareaInputStyle = useMemo(
      () => [
        viewStyle.input,
        {
          height: inputHeight,
          textAlignVertical: 'top',
        },
      ],
      [viewStyle, inputHeight]
    );

    return (
      <InputField
        skeleton={skeleton}
        ref={ref}
        value={value}
        onTextChange={onTextChange}
        placeholder={placeholder}
        disabled={disabled}
        errorKey={errorKey}
        successKey={successKey}
        inputHintKey={inputHintKey}
        form={form}
        field={field}
        onFocus={handleFocus}
        onBlur={handleBlur}
        forceFocus={forceFocus}
        multiline={true}
        numberOfLines={numberOfLines}
        minHeight={minHeight}
        inputHeight={inputHeight}
        maxLength={maxLength}
        style={style}
        inputStyle={textareaInputStyle}
        onContentSizeChange={handleContentSizeChange}
        {...textInputProps}
      />
    );
  }
);

export default React.memo(TextAreaField);
