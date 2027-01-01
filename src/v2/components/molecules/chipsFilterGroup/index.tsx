import React, {useEffect, useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScrollContainer from '../../atoms/scrollContainer';
import {StyleProp, View, ViewStyle} from 'react-native';
import Chip from '../../atoms/chip';
import {LabelTranslationType} from '../../atoms/text';

export interface IChipFilterItem {
  label: LabelTranslationType;
  value: any;
  onPress?: () => void;
  selectedIcon?: {
    iconName: string;
    iconColor?: string;
  };
  unSelectedIcon?: {
    iconName: string;
    iconColor?: string;
  };
}

export type LayoutType = 'horizontal' | 'vertical' | 'wrap';

interface IChipsFilterGroupProps {
  chipsList: IChipFilterItem[];
  layout?: LayoutType;
  initialSelected?: number | number[];
  allowMultipleSelection?: boolean;
  onSelectionChange?: (
    selectedIndexes: number[],
    selectedValues: any[]
  ) => void;
  onChipPress?: (index: number, item: IChipFilterItem) => void;
  style?: StyleProp<ViewStyle>;
  chipStyle?: StyleProp<ViewStyle>;
  scrollStyle?: StyleProp<ViewStyle>;
  scrollContentStyle?: StyleProp<ViewStyle>;
}

const ChipsFilterGroup: React.FC<IChipsFilterGroupProps> = ({
  chipsList,
  layout = 'horizontal',
  initialSelected,
  allowMultipleSelection = false,
  onSelectionChange,
  onChipPress,
  style: containerStyle,
  scrollStyle,
  scrollContentStyle,
  chipStyle,
}) => {
  // Determine initial selection based on props
  const getInitialSelection = (): number[] => {
    if (initialSelected !== undefined) {
      return Array.isArray(initialSelected)
        ? initialSelected
        : [initialSelected];
    }
    return [];
  };

  const [selectedIndexes, setSelectedIndexes] =
    React.useState<number[]>(getInitialSelection);

  useEffect(() => {
    setSelectedIndexes(getInitialSelection());
  }, [initialSelected]);
  const viewStyle = useStyle(styles);

  const verticalStyle = useMemo(
    () => [viewStyle.container, viewStyle.verticalContainer, containerStyle],
    [viewStyle.container, viewStyle.verticalContainer, containerStyle]
  );

  const wrapStyle = useMemo(
    () => [viewStyle.wrapContainer, containerStyle],
    [viewStyle.wrapContainer, containerStyle]
  );

  const handleChipPress = React.useCallback(
    (index: number) => {
      onChipPress?.(index, chipsList[index]);
      let newSelectedIndexes: number[];

      if (allowMultipleSelection) {
        if (selectedIndexes.includes(index)) {
          newSelectedIndexes = selectedIndexes.filter((i) => i !== index);
        } else {
          newSelectedIndexes = [...selectedIndexes, index];
        }
      } else {
        newSelectedIndexes = [index];
      }

      setSelectedIndexes(newSelectedIndexes);
      const selectedValues = newSelectedIndexes.map((i) => chipsList[i].value);
      onSelectionChange?.(newSelectedIndexes, selectedValues);
      chipsList[index]?.onPress?.();
    },
    [
      onChipPress,
      chipsList,
      allowMultipleSelection,
      onSelectionChange,
      selectedIndexes,
    ]
  );

  const renderChips = React.useMemo(() => {
    return chipsList.map((item, index) => (
      <Chip
        key={
          typeof item.label === 'string' ? item.label : item.label.key + index
        }
        {...item}
        selected={selectedIndexes.includes(index)}
        onPress={() => handleChipPress(index)}
        style={chipStyle}
      />
    ));
  }, [chipsList, selectedIndexes, handleChipPress, chipStyle]);

  if (layout === 'wrap') {
    return <View style={wrapStyle}>{renderChips}</View>;
  }

  if (layout === 'vertical') {
    return <View style={verticalStyle}>{renderChips}</View>;
  }

  // Default horizontal layout
  return (
    <ScrollContainer
      isHorizontal
      style={scrollStyle}
      contentStyle={scrollContentStyle}>
      {renderChips}
    </ScrollContainer>
  );
};

export default React.memo(ChipsFilterGroup);
