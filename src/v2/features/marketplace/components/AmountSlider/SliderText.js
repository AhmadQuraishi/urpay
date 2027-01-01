// @flow
import * as React from 'react';
import {useMemo} from 'react';
import {View} from 'react-native';
import {AmountCurrency} from 'src/components/AmountCurrency';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

const SliderText = ({
  amount,
  side,
  wrapperStyle,
}: {
  amount: number,
  side: 'start' | 'end',
  wrapperStyle?: ViewStyle,
}): React$Element<React.AbstractComponent<any, any>, mixed> => {
  const styles = useStyle(style);

  const isOnEndEdge = useMemo(() => side === 'end', [side]);

  return (
    <View
      style={[
        styles.amountHolderWrapper,
        isOnEndEdge ? styles.edgeEnd : styles.edgeStart,
        wrapperStyle,
      ]}>
      <AmountCurrency
        index={0}
        currency={''}
        amount={amount}
        amountSize={14}
        currencySize={10}
        style={[
          isOnEndEdge ? styles.edgeEnd : styles.edgeStart,
          styles.amountHolder,
        ]}
      />
    </View>
  );
};

export default SliderText;
