import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import { useStyle } from 'src/Theme/useStyle';
import style from './styles';
import AmountChipItem from './AmountChipItem';
import type { AmountChipProps } from './types';

const AmountChip = ({
  amounts,
  selectedIndex,
  onAmountPress,
}: AmountChipProps) => {
  const styles = useStyle(style);

  return (
    <View style={styles.wrapper}>
      {amounts.map((item, index) => (
        <AmountChipItem
          key={`${item.productSku}-${index}`}
          productSku={item.productSku}
          amount={item.amount}
          oldAmount={item.oldAmount}
          selected={index === selectedIndex}
          onPress={onAmountPress}
        />
      ))}
    </View>
  );
};

export default React.memo(AmountChip);
