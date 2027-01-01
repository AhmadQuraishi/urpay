import * as React from 'react';
import {useMemo} from 'react';
import {View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import AmountLabel from '../../atoms/amountLabel';
import { AppStylesV2 } from 'src/AppV2.style';

const SliderText = ({
  amount,
  currency = 'SAR',
  side,
  wrapperStyle,
}: {
  amount: number;
  currency?: string;
  side: 'start' | 'end';
  wrapperStyle?: ViewStyle;
}): React.ReactElement => {
  const viewStyle = useStyle(styles);

  const isOnEndEdge = useMemo(() => side === 'end', [side]);

  return (
    <View
      style={[
        viewStyle.amountHolderWrapper,
        isOnEndEdge ? viewStyle.edgeEnd : viewStyle.edgeStart,
        wrapperStyle,
      ]}>
      <AmountLabel
        currency={currency}
        amount={amount}
        amountSize={'S'}
        currencySize={'S'}
        decimalSize={'XS'}
        textColor={AppStylesV2.light}
        style={[
          isOnEndEdge ? viewStyle.edgeEnd : viewStyle.edgeStart,
          viewStyle.amountHolder,
        ]}
      />
    </View>
  );
};

export default SliderText;
