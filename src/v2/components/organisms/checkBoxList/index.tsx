import * as React from 'react';
import {FlatList, ListRenderItem, View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import CheckBox from '../../atoms/checkBox';
import {LabelTranslationType} from '../../atoms/text';

export interface CheckItem<T = any> {
  id: string;
  label: LabelTranslationType;
  subLabel?: LabelTranslationType;
  payload?: T;
}

interface ICheckBoxListProps {
  data: CheckItem[];
  onSelectionChange: (selected: CheckItem[]) => void;
  style?: ViewStyle | ViewStyle[];
  checkboxIconName?: string;
  showSelectAll?: boolean;
  selectAllLabel?: string;
  unselectAllLabel?: string;
  scrollEnabled?: boolean;
  nestedScrollEnabled?: boolean;
  contentContainerStyle?: ViewStyle;
  initialSelected?: CheckItem[] | string[];
}

const CheckBoxList: React.FC<ICheckBoxListProps> = ({
  data,
  onSelectionChange,
  style: overrideStyle,
  checkboxIconName,
  showSelectAll = false,
  selectAllLabel = 'selectAllLabelKey',
  unselectAllLabel = 'unselectAllLabelKey',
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
    if (isAllSelected) {
      unselectAll();
    } else {
      selectAll();
    }
  }, [isAllSelected, selectAll, unselectAll]);

  const renderItem = React.useCallback<ListRenderItem<CheckItem>>(
    ({item}) => (
      <CheckBox
        label={item.label}
        subLabel={item.subLabel}
        checked={isSelected(item.id)}
        onChange={(checked) => toggleSelection(item, checked)}
        iconName={checkboxIconName}
      />
    ),
    [checkboxIconName, isSelected, toggleSelection]
  );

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
        <CheckBox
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

export default React.memo(CheckBoxList);
