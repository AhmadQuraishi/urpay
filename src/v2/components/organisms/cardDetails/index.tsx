import React, {
  forwardRef,
  Fragment,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import SectionHeader, {
  ISectionHeaderProps,
} from '../../molecules/sectionHeader';
import CellViewGroup from '../cellViewGroup';
import KeyValCellView from '../../molecules/KeyValCellView';
import SuccessCellView from '../../molecules/successCellView';
import Card from '../../atoms/card';
import CellView, { ICellViewProps } from '../../molecules/cellView';
import { CellType } from './constants';
import { LabelTranslationType } from '../../atoms/text';
import EmptyView, { IEmptyViewProps } from '../../molecules/emptyView';
import ErrorView, { IErrorViewProps } from '../../molecules/errorView';
import { PageSpace } from '../../molecules/pageSpace';
import { useTranslation } from 'react-i18next';
import View from 'src/v2/components/atoms/view';
import Link from 'src/v2/components/atoms/link';

type CellViewType = (typeof CellType)[keyof typeof CellType];

const CELL_COMPONENTS: Record<CellViewType, React.ComponentType<any>> = {
  [CellType.CELL_VIEW]: CellView,
  [CellType.SUCCESS_CELL_VIEW]: SuccessCellView,
  [CellType.KEY_VAL_CELL_VIEW]: KeyValCellView,
};

export interface CardDetailsProps {
  collapsable?: boolean;
  isSelectAll?: boolean;
  data?: ICellViewProps[];
  withCheckBox?: boolean;
  withSelectAll?: boolean;
  style?: StyleProp<ViewStyle>;
  tailIcon?: ISectionHeaderProps['tailIcon'];
  itemType?: ICellViewProps['type'];
  header?: {
    label: LabelTranslationType;
    onPress?: () => void;
  };
  onItemPress?: (id: string, item: any) => void;
  initialSelected?: string[];
  onSelectionChange?: (id: string[], isAllSelected?: boolean) => void;
  headerStyle?: StyleProp<ViewStyle>;
  skeleton?: boolean;
  cellType?: CellViewType;
  emptyViewProps?: IEmptyViewProps;
  errorViewProps?: IErrorViewProps;
  showError?: boolean;
  withCard?: boolean;
}

export interface CardDetailsRef {
  toggleSelectAll: () => void;
  getAllSelected: () => string[];
  resetSelection: () => void;
  clearSelection: () => void;
  setSelected: (ids: string[]) => void;
}

const MIN_VISIBLE_ITEMS = 3;

const CardDetails = forwardRef<CardDetailsRef, CardDetailsProps>(
  (props, ref) => {
    const {
      header,
      isSelectAll = false,
      data,
      withCheckBox = false,
      withSelectAll = false,
      initialSelected = [],
      onSelectionChange = false,
      withCard = true,
      tailIcon,
      itemType,
      style,
      headerStyle,
      onItemPress,
      skeleton,
      cellType = CellType.CELL_VIEW,
      emptyViewProps,
      errorViewProps,
      collapsable,
    } = props;
    // Call all hooks unconditionally at the top (Rules of Hooks)
    const viewStyle = useStyle(styles);
    const [selectedIds, setSelectedIds] = useState<string[]>(initialSelected);
    const [expanded, setExpanded] = useState(false);

    const list = useMemo(() => {
      if (expanded && collapsable && data) {
        return data.slice(0, MIN_VISIBLE_ITEMS);
      }
      return data;
    }, [data, expanded, collapsable]);

    const { t } = useTranslation();
    const selectAll = useCallback(() => {
      if (data) {
        setSelectedIds(data.map((item) => item.id));
      }
    }, [data]);

    const unselectAll = useCallback(() => {
      setSelectedIds([]);
    }, []);

    const allSelected = data
      ? data.length > 0 && selectedIds.length === data.length
      : false;

    const handleToggleAll = useCallback(() => {
      allSelected ? unselectAll() : selectAll();
    }, [allSelected, selectAll, unselectAll]);

    useEffect(() => {
      if (typeof onSelectionChange === 'function') {
        onSelectionChange(selectedIds, allSelected);
      }
    }, [allSelected, onSelectionChange, selectedIds]);

    useImperativeHandle(ref, () => ({
      toggleSelectAll: handleToggleAll,
      getAllSelected: () => selectedIds,
      resetSelection: () => setSelectedIds([]),
      clearSelection: () => setSelectedIds([]),
      setSelected: (ids) => setSelectedIds(ids),
    }));

    const updatedStyle = useMemo(() => {
      return [viewStyle.container, style];
    }, [viewStyle.container, style]);

    const handleSelectToggle = useCallback(
      (id: string) => {
        setSelectedIds((prev) =>
          prev.includes(id) ? prev.filter((_id) => _id !== id) : [...prev, id]
        );
      },
      [setSelectedIds]
    );

    const handleToggleExpanded = useCallback(
      () => setExpanded((prev) => !prev),
      []
    );

    if (skeleton && !data?.length) {
      return (
        <Card style={updatedStyle}>
          {[1, 2, 3].map((item) => {
            return <View key={item} style={viewStyle.skeleton} skeleton />;
          })}
        </Card>
      );
    }

    const Component = withCard ? Card : Fragment;

    return (
      <View>
        {withSelectAll && (
          <>
            <CellView
              skeleton={skeleton}
              cellViewStyle={viewStyle.selectAll}
              title={
                allSelected
                  ? t('DeselectAll.Checkbox')
                  : t('SelectAll.Checkbox')
              }
              id={'0'}
              withCheckBox
              checkBox={{
                checked: allSelected,
                onChange: handleToggleAll,
              }}
            />
            <PageSpace />
          </>
        )}
        <Component style={updatedStyle}>
          {header && (
            <SectionHeader
              header={header}
              isSelectAll={isSelectAll && withCheckBox}
              allSelected={allSelected}
              onToggleAll={handleToggleAll}
              tailIcon={tailIcon}
              skeleton={skeleton}
              style={headerStyle}
            />
          )}
          {(!data && <ErrorView {...errorViewProps} />) || null}
          {(data?.length === 0 && <EmptyView {...emptyViewProps} />) || null}
          {data && data?.length > 0 && (
            <CellViewGroup
              contentStyle={viewStyle.cellContent}
              data={list}
              itemType={itemType}
              withCheckBox={withCheckBox}
              selectedIds={selectedIds}
              onSelectToggle={handleSelectToggle}
              onItemPress={onItemPress}
              skeleton={skeleton}
              CellComponent={CELL_COMPONENTS[cellType] ?? KeyValCellView}
            />
          )}
          {collapsable && data?.length > MIN_VISIBLE_ITEMS && (
            <Link
              label={{
                key: expanded ? 'ViewMore.Button' : 'Home.ViewLess',
              }}
              textSize="S"
              align="center"
              style={{ alignSelf: 'center' }}
              onPress={handleToggleExpanded}
            />
          )}
        </Component>
      </View>
    );
  }
);

export default React.memo(CardDetails);
