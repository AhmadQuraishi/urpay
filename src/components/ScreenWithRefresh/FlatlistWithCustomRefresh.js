// @flow
import * as React from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
  StyleSheet,
} from 'react-native';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {EmptyView, EmptyViewProps} from '../emptyView';
import getTestId from 'src/util/getTestId';
import {Util} from 'src/util';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type ItemProps = {
  Component: React.Node,
  item: Object,
};

const RenderItem = React.memo(
  ({item, Component}: ItemProps) => <Component item={item} />,
  (prevProps, nextProps) =>
    prevProps?.item?.id === nextProps?.item?.id &&
    nextProps?.selectedId !== nextProps?.item?.id &&
    prevProps?.selectedId !== nextProps?.item?.id
);

export type FlatListProps<T> = {
  data: T,
  onRefresh?: () => Promise<any>,
  onLoadMore?: () => void | Promise<void>,
  renderHeader: React.Node,
  renderComponent: (x: {item: any, index: number}) => React.Node,
  EmptyComponent?: EmptyViewProps,
  ListEmptyComponent: () => Promise<any>,
  extraData: any,
  listStyle?: any,
  listContainerStyle?: any,
  ListFooter: () => React.Node,
  footerComponent: () => React.Node,
  isScrollEnabled?: boolean,
  keyExtractor: string | ((item: T) => string),
  withFooter: boolean,
  isNoLineSeperater: boolean,
  lineSeparatorStyle?: ViewStyle,
  disableInlineRender?: boolean,
  noMemo?: boolean,
  listViewRef?: any,
};
export const FlatlistWithCustomRefresh = ({isScrollEnabled = true, withFooter = true, noMemo = false, ...props}: FlatListProps) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const listViewRef = props?.listViewRef ?? React.useRef(null);
  const {isRefreshing, onRefresh} = props;
  const [isLoadingMore, setIsLoadingMore] = React.useState(false);
  const isLoadingMoreRef = React.useRef(false);

  const onLoadMore = React.useCallback(async () => {
    if (isLoadingMoreRef.current === true) {
      return;
    }
    isLoadingMoreRef.current = true;
    setIsLoadingMore(true);
    await props.onLoadMore();
    setIsLoadingMore(false);
    isLoadingMoreRef.current = false;
  }, []);

  const LoadingMore = React.useCallback(() => {
    if (typeof props.footerComponent === 'function') {
      return props.footerComponent();
    }
    if (!withFooter) {
      return null;
    }
    return (
      <View style={{paddingBottom: 20}}>
        {isLoadingMore && <ActivityIndicator />}
      </View>
    );
  }, [isLoadingMore]);

  const lineSeparator = React.useCallback(() => {
    if (props.isNoLineSeperater) {
      return null;
    }
    return (
      <View style={[style.lineSeparatorStyle, props.lineSeparatorStyle]} />
    );
  }, [props.isNoLineSeperater, props.lineSeparatorStyle]);

  const msgToEmptyList = () => {
    return <EmptyView {...props.EmptyComponent} />;
  };
  const getkeyExtractor = (item, index) => {
    if (props.keyExtractor === undefined) {
      return `${item.id}_${index}`;
    } else if (typeof props.keyExtractor === 'function') {
      return props.keyExtractor?.(item, index);
    }
    return `${item[props.keyExtractor]}_${index}`;
  };

  if (props.data === null) {
    return <ActivityIndicator />;
  } //todo: should be removed

  return (
    <FlatList
      ref={listViewRef}
      scrollEnabled={isScrollEnabled}
      data={props.data}
      onScroll={props.onScroll}
      extraData={props.extraData}
      style={[style.listStyle, props.listStyle]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        props.listContainerStyle,
        style.contentContainerStyle,
      ]}
      ListHeaderComponent={props.renderHeader}
      renderItem={
        props.disableInlineRender
          ? props.renderComponent
          : ({item, index}) => (
              <RenderItem
                {...getTestId(
                  'RenderItem.df6462c7-2507-46da-8990-a7166bbc5e3e-' + index
                )}
                testID={props.accessibilityLabel || props.testID}
                index={index}
                selectedId={props.selectedId}
                item={item}
                Component={props.renderComponent}
              />
            )
      }
      onEndReached={props.onLoadMore ? onLoadMore : undefined}
      onEndReachedThreshold={0.1}
      scrollEventThrottle={16}
      ListFooterComponent={LoadingMore}
      refreshControl={
        <RefreshControl
          tintColor={
            Util.Functions.IsIOS ? 'transparent' : AppStylesV2.disabled_opacity
          }
          titleColor={
            Util.Functions.IsIOS ? 'transparent' : AppStylesV2.disabled_opacity
          }
          refreshing={isRefreshing}
          onRefresh={onRefresh}
        />
      }
      onRefresh={onRefresh}
      ListEmptyComponent={
        props.ListEmptyComponent ? props.ListEmptyComponent : msgToEmptyList
      }
      refreshing={isRefreshing}
      keyExtractor={getkeyExtractor}
      ItemSeparatorComponent={lineSeparator}
    />
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    contentContainerStyle: {paddingBottom: 100},
    listStyle: {
      paddingTop: 20,
      paddingBottom: 0,
      backgroundColor: AppStylesV2.background_light,
    },
    lineSeparatorStyle: {
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 0.8,
    },
  });
