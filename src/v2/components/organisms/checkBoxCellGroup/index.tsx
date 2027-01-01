import * as React from 'react';
import {FlatList, ListRenderItem, View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import CheckBoxCell, {ICheckBoxCellProps} from '../../molecules/checkBoxCell';
import {LabelTranslationType} from '../../atoms/text';

export interface CheckItem {
  id: string;
  label: LabelTranslationType;
  payload?: Omit<ICheckBoxCellProps, 'label' | 'isChecked' | 'onChange'>;
}

interface ICheckBoxCellGroupProps {
  data: CheckItem[];
  onSelectionChange: (selected: CheckItem[]) => void;
  style?: ViewStyle | ViewStyle[];
  showSelectAll?: boolean;
  selectAllLabel?: string;
  unselectAllLabel?: string;
  scrollEnabled?: boolean;
  nestedScrollEnabled?: boolean;
  contentContainerStyle?: ViewStyle;
  selected?: boolean;
  initialSelected?: CheckItem[] | string[];
}

const CheckBoxCellGroup: React.FC<ICheckBoxCellGroupProps> = ({
  data,
  onSelectionChange,
  style: overrideStyle,
  showSelectAll = false,
  selectAllLabel = 'selectAllLabelKey',
  unselectAllLabel = 'unselectAllLabelKey',
  selected = false,
  scrollEnabled = false,
  nestedScrollEnabled = true,
  contentContainerStyle,
  initialSelected = [],
}) => {
  const style = useStyle(styles);

  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(
    new Set(
      initialSelected.map((item) => (typeof item === 'string' ? item : item.id))
    )
  );

  const isAllSelected = selectedIds.size === data.length && data.length > 0;

  const toggleSelection = React.useCallback(
    (item: CheckItem, selected: boolean) => {
      const newSelected = new Set(selectedIds);
      if (selected) {
        newSelected.add(item.id);
      } else {
        newSelected.delete(item.id);
      }
      setSelectedIds(newSelected);

      const selectedItems = data.filter((d) => newSelected.has(d.id));
      onSelectionChange(selectedItems);
    },
    [selectedIds, data, onSelectionChange]
  );

  const selectAll = React.useCallback(() => {
    const allIds = new Set(data.map((item) => item.id));
    setSelectedIds(allIds);
    onSelectionChange(data);
  }, [data, onSelectionChange]);

  const unselectAll = React.useCallback(() => {
    setSelectedIds(new Set());
    onSelectionChange([]);
  }, [onSelectionChange]);

  const isSelected = React.useCallback(
    (id: string) => selectedIds.has(id),
    [selectedIds]
  );

  const handleSelectAllToggle = React.useCallback(() => {
    isAllSelected ? unselectAll() : selectAll();
  }, [isAllSelected, selectAll, unselectAll]);

  const renderItem = React.useCallback<ListRenderItem<CheckItem>>(
    ({item}) => (
      <CheckBoxCell
        label={item.label}
        checked={isSelected(item.id)}
        onChange={(checked) => toggleSelection(item, checked)}
        selected={selected}
        {...item.payload}
      />
    ),
    [selected, isSelected, toggleSelection]
  );

  // Notify parent of initial selection on mount
  React.useEffect(() => {
    const selectedItems = data.filter((d) => selectedIds.has(d.id));
    onSelectionChange(selectedItems);
  }, []);

  const combinedStyle = React.useMemo(() => {
    return [style.container, overrideStyle];
  }, [style.container, overrideStyle]);

  return (
    <View style={combinedStyle}>
      {showSelectAll && (
        <CheckBoxCell
          label={isAllSelected ? unselectAllLabel : selectAllLabel}
          checked={isAllSelected}
          onChange={handleSelectAllToggle}
        />
      )}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
        scrollEnabled={scrollEnabled}
        nestedScrollEnabled={nestedScrollEnabled}
        contentContainerStyle={contentContainerStyle}
      />
    </View>
  );
};

export default React.memo(CheckBoxCellGroup);
