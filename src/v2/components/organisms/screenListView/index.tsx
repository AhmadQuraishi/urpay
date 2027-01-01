import React, {useMemo, useCallback} from 'react';
import {
  FlatList,
  ActivityIndicator,
  RefreshControl,
  StyleProp,
  ViewStyle,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import Loader from '../../atoms/loader';
import { useController } from './controller';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { PageSpace } from '../../molecules/pageSpace';
import View from '../../atoms/view';
import CellView from '../../molecules/cellView';

export type ListViewResponse<T> = {
  data: T[];
  pagination: any;
};

export type ListViewRequest = {
  filter?: any;
  search?: string;
  pagination?: any;
};

export interface IScreenListViewProps<T> {
  renderItem: (item: T, index: number) => React.ReactElement;
  fetchData: (request: ListViewRequest) => Promise<ListViewResponse<T>>;
  skeletonNumber?: number;
  skeletonView?: React.ReactNode;
  refreshable?: boolean;
  idleView?: React.ReactNode;
  emptyView?: React.ReactNode;
  errorView?: React.ReactNode;
  headerView?: React.ReactNode;
  footerView?: React.ReactNode;
  itemSeparatorView?: React.ReactNode;
  pageCount?: number;
  filter?: any;
  search?: string;
  withoutBackground?: boolean;
  version?: string;
  idle?: boolean;
  numberOfColumns?: number;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  onContentSizeChange?: (contentWidth: number, contentHeight: number) => void;
}

function ScreenListView<T>({
  renderItem,
  fetchData,
  skeletonNumber = 5,
  refreshable = false,
  emptyView,
  idleView,
  headerView,
  footerView,
  pageCount = 1,
  search,
  filter,
  version,
  idle,
  numberOfColumns = undefined,
  onScroll,
  onContentSizeChange
}: IScreenListViewProps<T>) {
  const {
    data,
    loading,
    refreshing,
    handleRefresh,
    handleLoadMore,
  } = useController<T>({
    fetchData,
    pageCount,
    refreshable,
    search,
    filter,
    isIdel: idle,
    version
  });

  const style = useStyle(styles);

  const footerLoader = useMemo(
    () => (
      <>
        {loading && data.length > 0 ? (
          <View style={style.footer}>
            <ActivityIndicator size="small" />
          </View>
        ) : null}
        {footerView}
      </>
    ),

    [footerView, loading, data.length]
  );

  const listHeaderComponent = useCallback(() => {
    return headerView || null;
  }, [headerView]);

  const listEmptyComponent = useCallback(() => {
    return emptyView || null;
  }, [emptyView]);

  const memoRenderItem = useCallback(
    ({ item, index }: { item: T; index: number }) => {
      if (loading && skeletonNumber && data?.length <= skeletonNumber)
        return <CellView skeleton={true}
          title={''}
          subtitle2={''}
          subtitle={''}
          cellViewStyle={{ height: 70 }}
          id={'skeleton' + index}
          key={'skeleton' + index} />
      return renderItem(item, index);
    },
    [renderItem, loading, skeletonNumber]
  );

  const memoRefreshControl = useMemo(
    () =>
      refreshable ? (
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      ) : undefined,
    [refreshable, handleRefresh]
  );

  return (
    <>
      {(() => {
        if (idle) return <>{idleView}</>;

        return (
          <FlatList
          onContentSizeChange={onContentSizeChange}
            data={loading && data.length == 0 ? new Array(skeletonNumber).fill({}) : data}
            renderItem={memoRenderItem}
            ListFooterComponent={footerLoader}
            ListHeaderComponent={listHeaderComponent}
            ListEmptyComponent={listEmptyComponent}
            refreshControl={memoRefreshControl}
            ItemSeparatorComponent={PageSpace}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            keyExtractor={(item, index) => `${index}`}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            numColumns={numberOfColumns}
            columnWrapperStyle={numberOfColumns && style.rowWrapperStyle}
            style={numberOfColumns && style.listStyle}
            contentContainerStyle={[numberOfColumns && style.contentContainerStyle,{ paddingBottom: 42 }]}
            onScroll={onScroll}
            scrollEventThrottle={16}
          />
        );
      })()}
    </>
  );
}

const memoScreenListView = React.memo(ScreenListView) as <T>(
  props: IScreenListViewProps<T>
) => React.ReactElement | null;

export default memoScreenListView;
