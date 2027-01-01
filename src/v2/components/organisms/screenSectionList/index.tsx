import React, { useMemo, useCallback } from 'react';
import {
  SectionList,
  ActivityIndicator,
  RefreshControl,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import Loader from '../../atoms/loader';
import { useController } from './controller';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
export * from './types';
import {
  IScreenSectionListProps,
  Section,
  ISectionListRequest,
  ISectionListResponse,
} from './types';
import View from '../../atoms/view';
import CellView from '../../molecules/cellView';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';
import header from '../../atoms/header';
import Header from '../../atoms/header';

// Export aliases for backward compatibility
export type SectionListRequest<T = any> = ISectionListRequest;
export type SectionListResponse<T = any> = ISectionListResponse<T>;

function ScreenSectionList<T>({
  renderItem,
  groupingFunction,
  renderSectionHeader,
  fetchData,
  skeletonNumber = 3,
  refreshable = false,
  emptyView,
  errorView,
  idleView,
  headerView,
  footerView,
  itemSeparatorView,
  sectionSeparatorView,
  search,
  filter,
  version,
  isIdel,
  sectionListStyle,
  hasMoreResolver,
  extraData,
  initialNumToRender = 10,
  maxToRenderPerBatch = 5,
  keyExtractor,
  onScroll,
  onContentSizeChange
}: IScreenSectionListProps<T>) {
  const {
    data: sections,
    loading,
    refreshing,
    error,
    handleRefresh,
    handleLoadMore,
    showSkeleton
  } = useController<T>({
    fetchData,
    pageCount: 1,
    isIdel,
    refreshable,
    filter,
    search,
    groupingFunction,
    version,
    hasMoreResolver,
    skeletonNumber
  });
  const style = useStyle(styles);

  const memoFooterLoader = useMemo(
    () => (
      <>
        {loading && !showSkeleton && sections && sections.length > 0 ? (
          <View style={style.footer}>
            <ActivityIndicator size="small" />
          </View>
        ) : null}

        {footerView}
      </>
    ),
    [footerView, loading, sections?.length, showSkeleton, style]
  );

  const memoRenderItem = useCallback(
    ({ item, index, section }: { item: T; index: number; section: Section<T> }) => {
      const isLastItem = index === section.data.length - 1;
      const isFirstItem = index === 0;
      return (
        <View
          style={[
            showSkeleton ? style.cellContainerPlaceholder : null,
            {
              borderTopRightRadius: 0,
              borderTopLeftRadius: 0,
              borderBottomRightRadius: 0,
              borderBottomLeftRadius: 0,
            },
            isFirstItem && style.firstItem,
            isLastItem && style.lastItem,
            style.cardItem
          ]}
        >
          {!showSkeleton ? renderItem(item, index, section) :
            <View skeleton={true} style={[
              style.cellPlaceholder,
              isFirstItem && style.firstItem,
              isLastItem && style.lastItem
            ]}
            />
          }
        </View>
      );
    },
    [renderItem, showSkeleton, style]
  );

  const memoRenderSectionHeader = useCallback(
    ({ section }: { section: Section<T> }) => {
      if(!showSkeleton && !section.title)return null
      return (
        <View  style={{  marginVertical: 12 }}>
          {(showSkeleton)
            ? <View skeleton={true} style={{ minHeight: 22 }} /> :
            <Header label={section.title || ''} headerStyle="SECTION_LIST" />
          }
        </View>
      );
    },
    [renderSectionHeader, showSkeleton]
  );

  const memoRefreshControl = useMemo(
    () =>
      refreshable ? (
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      ) : undefined,
    [refreshable, refreshing, handleRefresh]
  );

  const memoItemSeparator = useCallback(
    () => itemSeparatorView || null,
    [itemSeparatorView]
  );

  const memoSectionSeparator = useCallback(
    () => sectionSeparatorView || null,
    [sectionSeparatorView]
  );

  const memoKeyExtractor = useCallback(
    (item: any, index: number) => (item?.id || index).toString(),
    []
  );

  const listHeaderComponent = useCallback(() => {
    return headerView || null;
  }, [headerView]);

  const listEmptyComponent = useCallback(() => {
    return emptyView || null;
  }, [emptyView]);

  return (
    <>
      {(() => {
        if (isIdel) return <>{idleView}</>;
        if (!skeletonNumber && (loading || refreshing) && (!sections || sections.length === 0)) {
          return (
            <View style={style.center}>
              <Loader size="large" />
            </View>
          );
        }
        if (error) {
          return <>{errorView}</>;
        }

        return (
          <SectionList<T, Section<T>>
            onContentSizeChange={onContentSizeChange}
            onScroll={onScroll}
            sections={sections as any}
            refreshing={refreshing}
            renderItem={memoRenderItem}
            ListHeaderComponent={listHeaderComponent}
            renderSectionHeader={memoRenderSectionHeader}
            ListFooterComponent={memoFooterLoader}
            ListEmptyComponent={listEmptyComponent}
            refreshControl={memoRefreshControl}
            // ItemSeparatorComponent={memoItemSeparator}
            // SectionSeparatorComponent={memoSectionSeparator}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            // removeClippedSubviews
            windowSize={10}
            initialNumToRender={initialNumToRender}
            maxToRenderPerBatch={maxToRenderPerBatch}
            updateCellsBatchingPeriod={50}
            extraData={extraData}
            stickySectionHeadersEnabled={false}
            keyExtractor={keyExtractor || memoKeyExtractor}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            style={sectionListStyle?.style}
            contentContainerStyle={[{ paddingBottom: 42 }, sectionListStyle?.contentContainerStyle]}
          // style={{direction:'ltr'}}
          scrollEventThrottle={16}
          />
        );
      })()}
    </>
  );
}

const memoScreenSectionList = React.memo(ScreenSectionList) as <T>(
  props: IScreenSectionListProps<T>
) => React.ReactElement | null;

export default memoScreenSectionList;
