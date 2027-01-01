// @flow
import * as React from 'react';
import {View} from 'react-native';
import Text from '../Text';
import getTestId from 'urpay/utils/getTestId';
import {useStyle} from 'src/Theme/useStyle';
import style from './style';

type Props = {
  amount: number,
  currency?: string,
  amountSize?: number,
  currencySize?: number,
  amountStyle?: Object,
  currencyStyle?: Object,
  isNumberBold?: boolean,
  isReversed?: boolean,
  index: number,
};
export const Amount = ({currency = 'SAR', amountSize = 16, currencySize = 4, isNumberBold = true, ...props}: Props) => {
  const styles = useStyle(style);
  return (
    <View
      style={[
        styles.mainContainer,
        props.style,
        props.isReversed ? styles.reverse : '',
      ]}>
      <Text
        {...getTestId(`label-value-container-amounts-${props.index}`)}
        weight={isNumberBold === true ? 'bold' : 'light'}
        size={amountSize}
        style={[styles.amount, props.currencyStyle]}>
        {currency}{' '}
      </Text>
      <Text
        {...getTestId(`label-value-amounts-${props.index}`)}
        weight={isNumberBold === true ? 'bold' : 'light'}
        size={amountSize}
        style={[styles.amount, props.amountStyle]}>
        {props.amount}{' '}
      </Text>
    </View>
  );
};
