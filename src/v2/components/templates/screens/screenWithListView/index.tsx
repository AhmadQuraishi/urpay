import React, { useMemo, useState, useCallback } from 'react';
import { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import Screen, { IScreenProps } from '../screen';
import ScreenListView, {
  IScreenListViewProps,
} from '../../../organisms/screenListView';
import { IChoiceBarProps } from 'src/v2/components/organisms/choiceBar';
import View from 'src/v2/components/atoms/view';
import EmptyView, { IEmptyViewProps } from 'src/v2/components/molecules/emptyView';
import ErrorView, { IErrorViewProps } from 'src/v2/components/molecules/errorView';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';
import AppContext from 'urpay/utils/AppContext';

export interface IScreenWithListViewProps<T>
  extends Omit<IScreenListViewProps<T>, 'filter' | 'search' | 'emptyView' | 'errorView'>,
  IScreenProps {
  emptyViewProps?: IEmptyViewProps;
  errorViewProps?: IErrorViewProps;
  idle?: boolean
}

function ScreenWithListViewInner<T>({
  // List View Props
  fetchData,
  renderItem,
  idleView,
  footerView,
  headerView,
  itemSeparatorView,
  skeletonView,
  skeletonNumber,
  pageCount,
  refreshable,
  withoutBackground,
  version,
  idle,
  numberOfColumns,
  // Screen Props
  headerProps,
  searchProps,
  filterProps,
  footerProps,
  emptyViewProps = {
    iconName: 'emptysearch',
    titleKey: { key: 'neopTransactions.Result.Title' },
    subTitleKey: { key: 'neopTransactions.Result.Description' },
  },
  errorViewProps = {
    iconName: 'Warning2',
    titleLabel: { key: 'neopMusaned.Technical.Title' },
    subTitleLabel: { key: 'IntTransfer.TransferOptions.ErrorMessage' }
  },
  children,
  ...rest
}: IScreenWithListViewProps<T>) {
  const emptyView = useMemo(
    () => <EmptyView {...emptyViewProps} />,
    [emptyViewProps]
  );
  const errorView = useMemo(
    () => <ErrorView {...errorViewProps} />,
    [errorViewProps]
  );


  const [searchValue, setSearchValue] = useState<string | undefined>();
  const [filterValue, setFilterValue] = useState<object | undefined>();
  const screenRef = React.useRef<any>(null);
  const contentHeightRef = React.useRef<number>(0);

  const wrappedSearchProps = useMemo(() => {
    if (!searchProps) {
      return undefined;
    }

    return {
      ...searchProps,
      onSearchChange: (text: string) => {
        setSearchValue(text);
        searchProps.onSearchChange?.(text);
      }
    };
  }
    , [searchProps]);

  const wrappedFilterProps = useMemo(() => {
    if (!filterProps) {
      return undefined;
    }

    setFilterValue(filterProps.chipsList[0].payload);

    return {
      ...filterProps,
      onPress: (payload: any) => {
        setFilterValue(payload);
        filterProps.onPress?.(payload);
      }
    } as IChoiceBarProps<any>;
  }
    , [filterProps]);

  const onContentSizeChange = useCallback((contentWidth, contentHeight) => {
    contentHeightRef.current = contentHeight;
  }, []);

  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>): void => {
    const { x, y } = event.nativeEvent.contentOffset;
    if (contentHeightRef.current < getScreenHight()) {
      return;
    }
  
    if (
      y >= 10 
    ) {
      // console.log("==emad==", AppContext.getCurrentRoute(), "SectionList", "hide header");
      screenRef.current?.hideHeader();
    } else {
      // console.log("==emad==", AppContext.getCurrentRoute(), "SectionList", "show header");
      screenRef.current?.showHeader();
    }
  }, []);


  return (
    <Screen
      ref={screenRef}
      headerProps={headerProps}
      searchProps={wrappedSearchProps}
      filterProps={wrappedFilterProps}
      footerProps={footerProps}
      disableAutoHeaderHidden={false}
      {...rest}>
      {/* idk what is the cases for the children */}
      {children}
      <ScreenListView<T>
        onContentSizeChange={onContentSizeChange}
        fetchData={fetchData}
        renderItem={renderItem}
        idleView={idleView}
        emptyView={emptyView}
        errorView={errorView}
        footerView={footerView}
        headerView={headerView}
        itemSeparatorView={itemSeparatorView}
        skeletonView={skeletonView}
        skeletonNumber={skeletonNumber}
        filter={filterValue}
        search={searchValue}
        pageCount={pageCount}
        refreshable={refreshable}
        withoutBackground={withoutBackground}
        version={version}
        idle={idle}
        numberOfColumns={numberOfColumns}
        onScroll={onScroll}
      />

    </Screen>
  );
}

const ScreenWithListView = React.memo(ScreenWithListViewInner) as <T>(
  props: IScreenWithListViewProps<T>
) => React.ReactElement;

export default ScreenWithListView;
