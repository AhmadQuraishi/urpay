import React, {useCallback, useMemo} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import View from '../../atoms/view';
import Chip from '../../atoms/chip';
import {IChoiceChipProps} from '../../organisms/choiceBar';

export interface ISegmentControlProps<T> {
  chipsList: IChoiceChipProps<T>[];
  selectedIndex: number;
  onSelectionChange: (index: number, payload?: T) => void;
  style?: StyleProp<ViewStyle>;
}

function SegmentControlInner<T>({
  chipsList,
  selectedIndex,
  onSelectionChange,
  style: containerStyle,
}: ISegmentControlProps<T>) {
  const viewStyle = useStyle(styles);
  const handleTabPress = React.useCallback(
    (index: number) => {
      if (index !== selectedIndex) {
        onSelectionChange(index, chipsList[index].payload);
      }
    },
    [selectedIndex, onSelectionChange, chipsList]
  );

  const containerStyles = useMemo(
    () => [viewStyle.container, containerStyle],
    [viewStyle.container, containerStyle]
  );
  const chipStyles = useCallback(
    (isSelected: boolean) => [
      viewStyle.chip,
      !isSelected && viewStyle.unSelectedChip,
    ],
    [viewStyle.chip, viewStyle.unSelectedChip, selectedIndex]
  );

  const renderChips = useMemo(() => {
    return chipsList.map((chip, index) => {
      const isSelected = index === selectedIndex;
      return (
        <Chip
          key={
            typeof chip.label === 'string' ? chip.label : chip.label.key + index
          }
          label={chip.label}
          selected={isSelected}
          onPress={() => handleTabPress(index)}
          style={chipStyles(isSelected)}
        />
      );
    });
  }, [chipsList, selectedIndex, handleTabPress, viewStyle]);

  return <View style={containerStyles}>{renderChips}</View>;
}

const SegmentControl = React.memo(<T,>(props: ISegmentControlProps<T>) => (
  <SegmentControlInner {...props} />
)) as <T>(props: ISegmentControlProps<T>) => React.ReactElement;

export default SegmentControl;
