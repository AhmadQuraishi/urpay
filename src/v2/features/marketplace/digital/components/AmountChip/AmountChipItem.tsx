import * as React from 'react';
import { useCallback, useMemo } from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import style from './styles';
import type { AmountChipItemProps } from './types';

const AmountChipItem = ({
  productSku,
  amount,
  oldAmount,
  selected = false,
  onPress,
}: AmountChipItemProps) => {
  const styles = useStyle(style);
  const { AppStylesV2 } = useTheme();

  const textColor = useMemo(
    () => (selected ? AppStylesV2.light : AppStylesV2.content_paragraph),
    [selected, AppStylesV2]
  );

  const containerStyle = useMemo(
    () => [styles.container, selected ? styles.selected : styles.unselected],
    [styles, selected]
  );

  const handlePress = useCallback(() => {
    onPress?.(productSku);
  }, [onPress, productSku]);

  const strikethroughStyle = useMemo(
    () => [styles.strikethrough, { backgroundColor: textColor }],
    [styles.strikethrough, textColor]
  );

  return (
    <TouchableOpacity style={containerStyle} onPress={handlePress}>
      <AmountLabel
        amount={amount}
        amountSize="S"
        currencySize="S"
        decimalSize="S"
        textColor={textColor}
      />
      {!!oldAmount && (
        <View style={styles.oldAmountContainer}>
          <Text
            label={oldAmount}
            textSize="XS"
            color={textColor}
            numberOfLines={1}
          />
          <View style={strikethroughStyle} />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default React.memo(AmountChipItem);
