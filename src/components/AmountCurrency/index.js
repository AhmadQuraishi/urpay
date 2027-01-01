// @flow
import React from 'react';
import { View } from 'react-native';
import Text from '../TextV2';
import { Util } from 'urpay/utils';
import i18n from 'i18next';
import styles from './style';
import getTestId from 'src/util/getTestId';
import type {
  TextStyle,
  ViewStyle,
} from 'react-native/Libraries/StyleSheet/StyleSheet';
import { useTheme } from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';

type Props = {
  amount: number | string,
  currency?: string,
  amountSize?: number,
  currencySize?: number,
  decimalSize?: number,
  amountStyle?: Object,
  currencyStyle?: Object,
  currencyLabelStyle?: TextStyle,
  containerStyle?: ViewStyle,
  amountColor?: string,
  currencyColor?: string,
  style?: any,
  containerStyle?: any,
  withDecimal: boolean,
  index: number,
};

export const AmountCurrency = ({
  amount,
  currency = i18n.t('general.sar'),
  amountSize = '24',
  currencySize = '16',
  decimalSize,
  amountStyle,
  currencyStyle,
  currencyLabelStyle,
  containerStyle,
  amountColor,
  currencyColor,
  style,
  withDecimal = true,
  index,
}: Props) => {
  const { AppStylesV2 } = useTheme();

  const result = React.useMemo(() => {
    let amountVal;
    if (amount?.toString().includes(',')) {
      amountVal = amount;
    } else {
      amountVal = Util.Functions.MoneyFormat(amount);
    }
    let x = amountVal.split('.');
    return x;
  }, [amount]);

  const isSarCurrency = ['sar', 'SAR', 'ريال'].includes(currency?.trim?.());

  return (
    <View
      {...getTestId(`amount-${index || 'main'}`)}
      style={[
        style,
        styles.mainContainer,
        containerStyle,
        [
          !languageUtil.isRTL() &&
            isSarCurrency && { flexDirection: 'row-reverse' },
        ],
      ]}
    >
      <View
        style={[
          styles.amountContainer,
          { justifyContent: 'center', alignItems: 'flex-end' },
        ]}
      >
        <Text
          {...getTestId(`master-amount-${index || 'main'}`)}
          size={amountSize}
          color={amountColor ?? AppStylesV2.content_inverted}
          numberOfLines={1}
          style={amountStyle}
        >
          {result[0]}
        </Text>
        {withDecimal && result[1] && (
          <View style={styles.amountContainer}>
            <Text
              size={decimalSize ?? currencySize}
              color={amountColor ?? AppStylesV2.content_inverted}
              numberOfLines={1}
              style={[currencyStyle, { alignSelf: 'flex-end' }]}
            >
              .
            </Text>
            <Text
              {...getTestId(`fraction-amount-${index || 'main'}`)}
              size={decimalSize ?? currencySize}
              color={amountColor ?? AppStylesV2.content_inverted}
              numberOfLines={1}
              style={[currencyStyle, { alignSelf: 'flex-end' }]}
            >
              {result[1]}
            </Text>
          </View>
        )}
      </View>
      <Text
        {...getTestId(`currency-${index || 'main'}`)}
        size={currencySize}
        color={currencyColor ?? AppStylesV2.content_inverted}
        numberOfLines={1}
        style={[styles.alignSelf]}
      >
        {' ' + currency + ' '}
      </Text>
    </View>
  );
};
