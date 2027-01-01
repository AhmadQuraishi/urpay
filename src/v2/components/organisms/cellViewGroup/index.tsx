import React, { useMemo } from 'react';
import { StyleProp, ViewStyle, View } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import CellView, { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { CELL_VIEW_TYPE } from '../../molecules/cellView/constants';
import { IKeyValViewProps } from '../../molecules/KeyValCellView';

interface ICellViewGroupProps {
  data: ICellViewProps[];
  itemStyle?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  itemType?: ICellViewProps['type'];
  selectedIds?: string[];
  withCheckBox?: boolean;
  onSelectToggle?: (id: string) => void;
  onItemPress?: (id: string, item: any) => void;
  skeleton?: boolean;
  CellComponent?: React.ComponentType<ICellViewProps | IKeyValViewProps>;
}

const CellViewGroup: React.FC<ICellViewGroupProps> = ({
  data,
  itemStyle,
  itemType,
  contentStyle,
  selectedIds = [],
  withCheckBox,
  onSelectToggle = () => {},
  onItemPress,
  skeleton,
  CellComponent = CellView,
}) => {
  const viewStyle = useStyle(styles);

  const combinedItemStyle = useMemo(() => {
    return [viewStyle.itemStyle, itemStyle];
  }, [viewStyle.itemStyle, itemStyle]);

  const combinedContainerStyle = useMemo(() => {
    return [viewStyle.container, viewStyle[`container_${itemType}`]];
  }, [viewStyle, itemType]);

  return (
    <View style={combinedContainerStyle}>
      {data.map((item, index) => {
        return (
          <CellComponent
            type={itemType}
            key={item.id || `${item.title}-${index}`}
            cellViewStyle={combinedItemStyle}
            contentStyle={contentStyle}
            checkBox={{
              checked: selectedIds.includes(item.id),
              onChange: () => onSelectToggle(item.id),
            }}
            withCheckBox={withCheckBox}
            onPress={onItemPress}
            skeleton={skeleton}
            {...item}
          />
        );
      })}
    </View>
  );
};

export default React.memo(CellViewGroup);
