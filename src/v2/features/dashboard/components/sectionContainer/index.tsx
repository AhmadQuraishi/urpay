import React, {useCallback, useMemo, useState} from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import styles from './styles';
import SectionHeader, {
  ISectionHeaderProps,
} from 'src/v2/components/molecules/sectionHeader';
import {LabelTranslationType} from 'src/v2/components/atoms/text';

interface CardDetailsProps {
  isSelectAll?: boolean;
  cellViewGroupData?: ICellViewProps[];
  withCheckBox?: boolean;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  tailIcon?: ISectionHeaderProps['tailIcon'];
  header?: {
    label: LabelTranslationType;
    onPress?: () => void;
  };
  headerStyle?: StyleProp<ViewStyle>;
}

const CardDetails: React.FC<CardDetailsProps> = ({
  header,
  isSelectAll = false,
  cellViewGroupData = [],
  withCheckBox = false,
  tailIcon,
  children,
  style,
  headerStyle,
}) => {
  const viewStyle = useStyle(styles);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const selectAll = useCallback(() => {
    setSelectedIds(cellViewGroupData.map((item) => item.id));
  }, [cellViewGroupData]);

  const unselectAll = useCallback(() => {
    setSelectedIds([]);
  }, []);

  const allSelected =
    cellViewGroupData.length > 0 &&
    selectedIds.length === cellViewGroupData.length;
  const handleToggleAll = useCallback(() => {
    allSelected ? unselectAll() : selectAll();
  }, [allSelected, selectAll, unselectAll]);

  const updatedStyle = useMemo(() => {
    return [viewStyle.container, style];
  }, [viewStyle, style]);

  return (
    <View style={updatedStyle}>
      {header && (
        <SectionHeader
          header={header}
          isSelectAll={isSelectAll && withCheckBox}
          allSelected={allSelected}
          onToggleAll={handleToggleAll}
          tailIcon={tailIcon}
          style={headerStyle}
        />
      )}
      {children}
    </View>
  );
};

export default React.memo(CardDetails);
