import {useCallback, useEffect, useMemo, useRef} from 'react';
import React from 'react';
import {
  StyleProp,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';

import Icon from 'src/v2/components/atoms/media/icon';

import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import useController from './controller';
import styles from './styles';
import Text, {TextSize} from '../../atoms/text';
import {TEXT_SIZES} from '../../atoms/text/constants';
import Title from '../../atoms/title';
import AmountsDropdown, {DropdownRef} from './dropdownAmounts';
import {Util} from 'urpay/utils';

export interface IAmountInputProps {
  type?: 'predefined' | 'default';
  amounts?: string[];
  initialValue?: string;
  textSize?: TextSize;
  currencySize?: TextSize;
  onChangeText: (str: string) => any;
  currency?: string;
  disabled?: boolean;
  maxValue?: number;
  isDecimal?: boolean;
  style?: StyleProp<ViewStyle>;
  isValid?: boolean;
  caretHidden?: boolean;
  autoFocus?: boolean;
}

const AmountInput: React.FC<IAmountInputProps> = ({
  initialValue,
  textSize = 'XXXXL',
  currencySize = 'XXXXL',
  onChangeText,
  currency = 'SAR',
  disabled = false,
  isValid = true,
  maxValue = 99999999,
  style,
  type = 'default',
  amounts = [],
  isDecimal = false,
  caretHidden = true,
  autoFocus = true,
}) => {
  const viewStyles = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const inputRef = useRef<TextInput>(null);
  const dropdownRef = useRef<DropdownRef>(null);

  const {onInputChange, value, displayValue, RIYAL_SYMBOL} = useController(
    initialValue,
    onChangeText,
    maxValue,
    isDecimal
  );

  useEffect(() => {
    if (autoFocus && !disabled) {
      const timeout = setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [autoFocus, disabled]);

  const hasValue = displayValue && displayValue.length > 0;

  const color = hasValue
    ? isValid
      ? AppStylesV2.content_heading
      : AppStylesV2.content_negative
    : AppStylesV2.content_disabled;

  const iconSize = TEXT_SIZES[textSize];

  const containerStyle = useMemo(() => {
    return [viewStyles.inputContainer, {borderColor: color}, style];
  }, [viewStyles.inputContainer, style, color]);

  const renderSymbol = useMemo(
    () => (
      <Title
        label={Util.Functions.IsSarCurrency(currency) ? RIYAL_SYMBOL : currency}
        textSize={currencySize}
        numberOfLines={1}
        color={color}
        style={viewStyles.riyal}
      />
    ),
    [currency, RIYAL_SYMBOL, currencySize, color, viewStyles.riyal]
  );

  const focusInput = useCallback(() => {
    if (type === 'predefined') {
      dropdownRef.current?.open();
    } else {
      inputRef.current?.focus();
    }
  }, [type]);

  // Split displayValue into integer and decimal parts
  const {integerPart, decimalPart} = useMemo(() => {
    // Use value to check if user is typing a decimal point, displayValue for formatted display
    const hasDecimalInValue = value && value.includes('.');
    const finalValue =
      displayValue && displayValue.length > 0
        ? displayValue
        : isDecimal
          ? '0.00'
          : '0';
    const parts = finalValue.split('.');

    // If isDecimal is true, always show decimal part
    // If value has a decimal point but displayValue doesn't (user just typed "."), show it
    if (isDecimal || hasDecimalInValue) {
      // If value has decimal but displayValue doesn't, use value to get the decimal part
      if (hasDecimalInValue && !finalValue.includes('.')) {
        const valueParts = value.split('.');
        return {
          integerPart: parts[0] || '0',
          decimalPart: valueParts[1] || '',
        };
      }
      return {
        integerPart: parts[0] || '0',
        decimalPart: parts[1] !== undefined ? parts[1] : isDecimal ? '00' : '',
      };
    }

    return {
      integerPart: parts[0] || '0',
      decimalPart: parts[1],
    };
  }, [displayValue, value, isDecimal]);

  // Calculate smaller text size for decimal part (2 sizes smaller)
  const decimalTextSize = useMemo(() => {
    const sizeOrder: TextSize[] = [
      'XXXXS',
      'XXXS',
      'XXS',
      'XS',
      'S',
      'M',
      'L',
      'XL',
      'XXL',
      'XXXL',
      'XXXXL',
      'XXXXXL',
      'XXXXXXL',
      'XXXXXXXL',
      'XXXXXXXXL',
      'XXXXXXXXXL',
      'XXXXXXXXXXL',
      'XXXXXXXXXXXL',
      'XXXXXXXXXXXXL',
    ];
    const currentIndex = sizeOrder.indexOf(textSize);
    const smallerIndex = Math.max(0, currentIndex - 2);
    return sizeOrder[smallerIndex];
  }, [textSize]);

  return (
    <TouchableOpacity
      activeOpacity={1}
      style={containerStyle}
      onPress={focusInput}>
      {Util.Functions.IsSarCurrency(currency) && renderSymbol}
      <View
        pointerEvents={type === 'default' ? 'auto' : 'none'}
        style={viewStyles.inputWrapper}>
        <TextInput
          ref={inputRef}
          inputMode={isDecimal ? 'decimal' : 'numeric'}
          keyboardType={isDecimal ? 'decimal-pad' : 'numeric'}
          editable={!disabled}
          blurOnSubmit
          onChangeText={onInputChange}
          value={value}
          style={[viewStyles.input, {fontSize: TEXT_SIZES[textSize]}]}
          placeholderTextColor={AppStylesV2.content_disabled}
          caretHidden={caretHidden}
          cursorColor={caretHidden ? "transparent" : undefined}
          autoFocus={true}
        />
        <View style={viewStyles.valuesContainer}>
          <Text label={integerPart} textSize={textSize} color={color} />
          {decimalPart !== undefined && (
            <>
              <Text label="." textSize={decimalTextSize} color={color} />
              <Text
                label={decimalPart}
                textSize={decimalTextSize}
                color={color}
              />
            </>
          )}
        </View>
      </View>
      {!Util.Functions.IsSarCurrency(currency) && renderSymbol}
      {type === 'predefined' && (
        <>
          <Icon
            name={'DownArrow'}
            fill={AppStylesV2.content_body}
            width={iconSize}
            height={iconSize}
            style={{marginBottom: iconSize / 4}}
          />
          <AmountsDropdown
            amounts={amounts}
            ref={dropdownRef}
            onSelect={onInputChange}
          />
        </>
      )}
    </TouchableOpacity>
  );
};

export default React.memo(AmountInput);
