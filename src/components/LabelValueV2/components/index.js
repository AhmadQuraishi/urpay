// @flow
import * as React from 'react';
import {View} from 'react-native';
import styles from '../style';
import TextV2 from '../../TextV2';
import getTestId from 'src/util/getTestId';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  amount: number,
  currency?: string,
  amountSize?: number,
  currencySize?: number,
  amountStyle?: Object,
  currencyStyle?: Object,
  isNumberBold?: boolean,
  isReversed?: boolean,
  isDiscount?: Boolean,
};

export const Amount = ({currency = 'SAR', amountSize = 16, currencySize = 4, isNumberBold = true, isReversed = false, ...props}: Props) => {
  const style = useStyle(styles);
  const amountComponent = (
    <TextV2
      {...getTestId(`amount-${props.index}`)}
      weight={isNumberBold === true ? 'bold' : 'light'}
      size={amountSize}
      style={[style.amount, props.amountStyle]}>
      {isReversed
        ? ` ${props.amount}${props.isDiscount ? '-' : ''}`
        : `${props.isDiscount ? '-' : ''}${props.amount} `}
    </TextV2>
  );

  const currencyComponent = (
    <TextV2
      {...getTestId(`currency-${props.index}`)}
      weight={isNumberBold === true ? 'bold' : 'light'}
      size={amountSize}
      style={[style.amount, props.currencyStyle]}>
      {currency}{' '}
    </TextV2>
  );

  return (
    <View style={[style.amountMainContainer, props.style]}>
      {isReversed
        ? [currencyComponent, amountComponent]
        : [amountComponent, currencyComponent]}
    </View>
  );
};
