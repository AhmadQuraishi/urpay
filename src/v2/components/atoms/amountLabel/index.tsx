import React, {memo, useMemo} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {Util} from 'urpay/utils/index';
import languageUtil from 'urpay/utils/languageUtil';
import {TEXT_SIZES} from '../text/constants';
import styles from './styles';
import {useTheme} from 'src/Theme/useTheme';
import Text from '../text';
import View from '../view';

export interface IAmountLabelProps {
  amount: number | string;
  currency?: string;
  amountSize?: keyof typeof TEXT_SIZES;
  currencySize?: keyof typeof TEXT_SIZES;
  decimalSize?: keyof typeof TEXT_SIZES;
  textColor?: string;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  skeleton?: boolean;
  showDecimal?: boolean;
  enableInputMode?: boolean;
  decimalPlaces?: number;
}

const AmountLabel: React.FC<IAmountLabelProps> = ({
  amount,
  currency = 'SAR',
  amountSize = 'XXXXL',
  currencySize = 'XXL',
  decimalSize = 'XXL',
  textColor,
  style,
  skeleton = false,
  containerStyle,
  showDecimal = true,
  enableInputMode = false,
  decimalPlaces = 5,
}) => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const RIYAL_SYMBOL = '\u{FDFC}';

  const udpatedColor = useMemo(() => {
    return textColor || AppStylesV2.content_heading;
  }, [AppStylesV2, textColor]);

  // Define the return type for useMemo () add example here
  type AmountParts = [string, string | undefined, boolean, boolean];

  const [integerPart, decimalPart, isNegative, isWrittenValue] =
    useMemo<AmountParts>(() => {
      let formattedAmount: string;
      let negative = false;
      let written = false;
      let numAmount: string | number = amount;

      if (typeof amount === 'string' && /مليون|million/i.test(amount)) {
        return [amount, undefined, negative, true];
      }

      if (typeof amount === 'string' && amount.startsWith('-')) {
        negative = true;
        numAmount = amount.slice(1);
      }

      if (typeof numAmount === 'string' && numAmount.includes(',')) {
        formattedAmount = numAmount;
      } else {
        const numericAmount =
          typeof numAmount === 'string' ? parseFloat(numAmount) : numAmount;

        // Check if number has decimal values and count them
        let decimalCount = 0; // default
        if (!isNaN(numericAmount) && showDecimal) {
          const numStr = numericAmount.toString();
          if (numStr.includes('.')) {
            const decimalPart = numStr.split('.')[1];
            decimalCount = decimalPart ? decimalPart.length : 0;
          }
        }

        formattedAmount = isNaN(numericAmount)
          ? '0.00'
          : Util.Functions.MoneyFormat(numericAmount, decimalCount);
      }
      const parts = formattedAmount.split('.');
      if (decimalPlaces !== undefined && parts[1]) {
        parts[1] = parts[1].slice(0, decimalPlaces);
      }
      return [...parts, negative, written] as AmountParts;
    }, [amount, decimalPlaces]);

  const isSarCurrency = useMemo(
    () => ['sar', 'SAR', 'ريال', '﷼'].includes(currency?.trim() ?? ''),
    [currency]
  );

  // Handle text direction and symbol position (Rules 1 and 8)
  const isRTL = languageUtil.isRTL();
  const mainContainerStyle = useMemo(
    () => [
      style,
      viewStyle.mainContainer,
      !isRTL && isSarCurrency && viewStyle.sarCurrencyContainer,
    ],
    [style, viewStyle, isSarCurrency, isRTL]
  );

  // Render the Riyal symbol using Text
  const renderSymbol = () => (
    <Text
      label={RIYAL_SYMBOL}
      textSize={currencySize}
      numberOfLines={1}
      style={viewStyle.riyal}
      color={udpatedColor}
    />
  );

  // Handle written values (e.g., "مليون")
  if (isWrittenValue) {
    return (
      <View style={mainContainerStyle}>
        {isSarCurrency && renderSymbol()}
        <Text
          label={integerPart}
          textSize={amountSize}
          numberOfLines={1}
          style={viewStyle.amountText}
          color={udpatedColor}
        />
      </View>
    );
  }
  return (
    <View style={[mainContainerStyle, containerStyle]} skeleton={skeleton}>
      {isSarCurrency && renderSymbol()}
      {isNegative && (
        <Text
          label="-"
          textSize={amountSize}
          numberOfLines={1}
          style={viewStyle.amountText}
          color={udpatedColor}
        />
      )}
      <View style={viewStyle.amountContainer}>
        <Text
          label={integerPart || '0'}
          textSize={amountSize}
          numberOfLines={1}
          style={viewStyle.amountText}
          color={udpatedColor}
        />

        {enableInputMode &&
          typeof amount === 'string' &&
          ['.', '.0', '.00'].some((suffix) => amount.endsWith(suffix)) && (
            <Text
              label={
                amount.endsWith('.00')
                  ? '.00'
                  : amount.endsWith('.0')
                    ? '.0'
                    : '.'
              }
              textSize={decimalSize}
              numberOfLines={1}
              style={viewStyle.decimalText}
              color={udpatedColor}
            />
          )}

        {decimalPart && (
          <>
            <Text
              label="."
              textSize={decimalSize}
              numberOfLines={1}
              style={viewStyle.decimalText}
              color={udpatedColor}
            />
            <Text
              label={decimalPart}
              textSize={decimalSize}
              numberOfLines={1}
              style={viewStyle.decimalText}
              color={udpatedColor}
            />
          </>
        )}
      </View>
      {!isSarCurrency && (
        <Text
          label={`${currency}`}
          textSize={currencySize}
          numberOfLines={1}
          style={viewStyle.currencyText}
          color={udpatedColor}
        />
      )}
    </View>
  );
};

export default memo(AmountLabel);
