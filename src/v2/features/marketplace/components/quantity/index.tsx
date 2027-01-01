import React from 'react';
import {View, StyleProp, ViewStyle} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import styles from './style';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Icon from 'src/v2/components/atoms/media/icon';
import Text, {TextSize} from 'src/v2/components/atoms/text';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import Avatar from 'src/v2/components/atoms/avatar';
import Button from 'src/v2/components/atoms/button';
import QuantitySkeleton from './QuantitySkeleton';

type Props = {
  showLeftBtn?: boolean;
  leftBtnIcon?: string;
  decrementItem: () => void;
  incrementItem: () => void;
  qty: number;
  style?: StyleProp<ViewStyle>;
  circleViewStyle?: StyleProp<ViewStyle>;
  iconSize?: number;
  showMinusIconOnly?: boolean;
  textSize?: TextSize;
  trashIconName?: string;
  plusIconName?: string;
  minusIconName?: string;
  iconFill?: string;
  circleViewMinusStyle?: StyleProp<ViewStyle>;
  isUpdating?: boolean;
};

function Quantity(props: Props) {
  const {
    minusIconName = 'Minus',
    plusIconName = 'PlusII',
    trashIconName = 'Trash',
    showMinusIconOnly = false,
    decrementItem,
    incrementItem,
    qty = 1,
    textSize = 'S',
    isUpdating = false,
  } = props;
  const style = useStyle(styles);
  const isMinusIconDisabled = !props.showLeftBtn && props.qty < 2;
  const isMinusIcon = props.qty > 1;

  if (isUpdating) {
    return <QuantitySkeleton style={props.style} />;
  }

  return (
    <View style={[style.main, props.style]}>
      <Button
        type="secondary_default"
        iconName={
          showMinusIconOnly
            ? minusIconName
            : isMinusIcon
              ? minusIconName
              : trashIconName
        }
        disabled={isMinusIconDisabled}
        iconSize={isMinusIcon ? undefined : 16}
        onPress={decrementItem}
        style={{width: 28, height: 28}}
        appearance="button_small"
      />

      <PageSpace size={13.5} isHorizontal />
      <Text label={String(qty)} textSize={textSize} />
      <PageSpace size={13.5} isHorizontal />

      <Button
        onPress={incrementItem}
        type="secondary_default"
        iconName={plusIconName}
        iconSize={15}
        style={{width: 28, height: 28}}
        appearance="button_small"
      />
    </View>
  );
}

export default Quantity;
