import React, {useCallback} from 'react';
import Card from 'src/v2/components/atoms/card';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import RadioButton from 'src/v2/components/atoms/radioButton';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import styles from './styles';

export type CellItem = {
  titleKey: string;
};

type CellProps = {
  onPress: (item: CellItem, index: number) => void;
  index: number;
  item: CellItem;
  isSelected: boolean;
};

const Cell: React.FC<CellProps> = ({onPress, index, item, isSelected}) => {
  const viewStyles = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const handleOnPress = useCallback(
    () => onPress(item, index),
    [index, item, onPress],
  );

  return (
    <Card style={viewStyles.card} onPress={handleOnPress}>
      <View style={viewStyles.textView}>
        <Text label={{key: item.titleKey}} textSize="S" style={viewStyles.text} />
      </View>
      <RadioButton
        id={`${index}`}
        type="outlined"
        size="small"
        selected={isSelected}
        onSelect={handleOnPress}
        iconColor={AppStylesV2.secondary_yellow}
      />
    </Card>
  );
};

export default React.memo(Cell);
