// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {ActivityIndicator, FlatList, SectionList, View} from 'react-native';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import Text from '../../components/Text';
import {PageSpace} from '../PageSpace/pageSpace';
import {EmptyView} from './emptyView';
import styles from './style';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type ItemProps = {
  Component: React.Node,
  item: Object,
};

const RenderItem = React.memo(
  ({item, Component, index, testID, accessibilityLabel}: ItemProps) => (
    <Component
      {...getTestId('Component.8bfafd91-0978-4e92-8967-b5483cb83183.' + index)}
      testID={accessibilityLabel || testID}
      item={item}
      index={index}
    />
  ),
  (prevProps, nextProps) =>
    prevProps?.item?.id === nextProps?.item?.id &&
    nextProps?.selectedId !== nextProps?.item?.id &&
    prevProps?.selectedId !== nextProps?.item?.id
);

type Props<T> = {
  data: T,
  isSectionList?: boolean,
  onRefresh?: () => Promise<any>,
  onLoadMore?: () => void | Promise<void>,
  headerProps: {[string]: string},
  renderHeader: (props: {listRef: {current: any}}) => React.Node,
  renderComponent: (x: {item: any, index: number}) => React.Node,
  EmptyComponent?: string,
  ListEmptyComponent: () => Promise<any>,
  extraData: any,
  listStyle?: any,
  listContainerStyle?: any,
  ListFooter: () => React.Node,
  footerComponent: () => React.Node,
  sectionHeaderTextStyle?: any,
  sectionHeaderTextSize?: number,
  isScrollEnabled?: boolean,
  keyExtractor: string | ((item: T) => string),
  withFooter: boolean,
  isNoLineSeperater: boolean,
  lineSeparatorStyle?: ViewStyle,
  disableInlineRender?: boolean,
  noMemo?: boolean,
};

export const ListView = React.forwardRef(({isSectionList = false, sectionHeaderTextStyle = {}, sectionHeaderTextSize = 4, isScrollEnabled = true, withFooter = true, noMemo = false, ...props}: Props, ref): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const listViewRef = React.useRef();
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [isLoadingMore, setIsLoadingMore] = React.useState(false);
  const isLoadingMoreRef = React.useRef(false);

  /**
   * Call refresh api and wait until we got the response to stop the loader
   * @returns {Promise<void>}
   */
  const onRefresh = async () => {
    setIsRefreshing(true);
    await props.onRefresh();
    setIsRefreshing(false);
  };

  /**
   * call load more and wait until we got the response to stop the loader
   * @returns {Promise<void>}
   */
  const onLoadMore = async () => {
    if (isLoadingMoreRef.current === true) {
      return;
    }
    isLoadingMoreRef.current = true;
    setIsLoadingMore(true);
    await props.onLoadMore();
    setIsLoadingMore(false);
    isLoadingMoreRef.current = false;
  };

  const LoadingIndicator = React.useCallback(() => {
    return (
      <ActivityIndicator
        {...getTestId('ActivityIndicator.dfdd9e9a-d899-43c6-8018-5686b37f1484')}
      />
    );
  }, []);

  const LoadingMore = React.useCallback(() => {
    if (typeof props.footerComponent === 'function') {
      return props.footerComponent();
    }
    if (!withFooter) {
      return null;
    }
    return (
      <View
        {...getTestId('View.c1a342f1-9ef1-4bde-8e8a-681ea62b8942')}
        style={{paddingBottom: 20}}>
        {isLoadingMore && (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.24883a9c-8441-4832-914b-56c31e1dc26d'
            )}
          />
        )}
      </View>
    );
  }, [isLoadingMore]);

  const sectionHeader = React.useCallback(({section: {title}}) => {
    if (!title) {
      return null;
    }
    return (
      <>
        <PageSpace
          {...getTestId('PageSpace.17cf303e-1ff3-4ca6-9873-2fd6a8dfcb95')}
        />
        <Text
          {...getTestId('Text.8217cf92-18a0-47fe-b8c2-59d34601d9ce')}
          size={sectionHeaderTextSize}
          style={[style.sectionHeaderText, sectionHeaderTextStyle]}>
          {title}
        </Text>
      </>
    );
  }, []);

  const lineSeparator = React.useCallback(() => {
    if (props.isNoLineSeperater) {
      return null;
    }
    return (
      <View
        {...getTestId('View.c91a20b1-44f6-4b8c-8a93-8cc43501aa2c')}
        style={[
          {
            borderBottomColor: AppStylesV2.border_default,
            borderBottomWidth: 0.8,
          },
          props.lineSeparatorStyle,
        ]}
      />
    );
  }, [props.isNoLineSeperater, props.lineSeparatorStyle]);

  const msgToEmptyList = () => {
    return (
      <EmptyView
        {...getTestId('EmptyView.5856d568-f848-4937-868b-b793312ed23f')}
        emptyMsg={props.EmptyComponent}
      />
    );
  };
  const getkeyExtractor = (item, index) => {
    if (props.keyExtractor === undefined) {
      return `${item.id}_${index}`;
    } else if (typeof props.keyExtractor === 'function') {
      return props.keyExtractor?.(item);
    }
    return `${item[props.keyExtractor]}_${index}`;
  };

  if (props.data === null) {
    return (
      <ActivityIndicator
        {...getTestId('ActivityIndicator.c542eac4-0982-4ff6-b701-568c558c5423')}
      />
    );
  }

  if (isSectionList === true) {
    return (
      <SectionList
        {...getTestId('SectionList.72be7d36-04f5-4fa8-8c8d-445fd3f74973')}
        ref={ref}
        scrollEnabled={isScrollEnabled}
        showsVerticalScrollIndicator={false}
        sections={props.data}
        style={[
          {
            paddingTop: 20,
          },
          props.listStyle,
        ]}
        renderSectionHeader={sectionHeader}
        ListHeaderComponent={props.renderHeader}
        contentContainerStyle={[
          {
            paddingBottom: 100,
            paddingHorizontal: AppStylesV2.page_padding,
          },
          props.listContainerStyle,
        ]}
        stickySectionHeadersEnabled={false}
        renderItem={props.renderComponent}
        onEndReached={props.onLoadMore ? onLoadMore : undefined}
        onEndReachedThreshold={0.1}
        ListFooterComponent={LoadingMore}
        RefreshControl={LoadingIndicator}
        onRefresh={onRefresh}
        ListEmptyComponent={
          props.ListEmptyComponent ? props.ListEmptyComponent : msgToEmptyList
        }
        refreshing={isRefreshing}
        keyExtractor={(item, index) => getkeyExtractor(item, index)}
        ItemSeparatorComponent={lineSeparator}
      />
    );
  } else {
    return (
      <FlatList
        {...getTestId('FlatList.af285c01-2060-4b9a-90f9-040cc15134e1')}
        ref={listViewRef}
        scrollEnabled={isScrollEnabled}
        data={props.data}
        extraData={props.extraData}
        style={[
          {
            paddingTop: 20,
            paddingBottom: 0,
            backgroundColor: props.bgColor || AppStylesV2.background_light,
            borderRadius: AppStylesV2.border_radius,
          },
          props.listStyle,
        ]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          {
            paddingHorizontal: AppStylesV2.page_padding,
          },
          props.listContainerStyle,
        ]}
        ListHeaderComponent={
          props.renderHeader ? (
            <props.renderHeader
              listRef={listViewRef}
              {...(props.headerProps || {})}
            />
          ) : null
        }
        renderItem={
          props.disableInlineRender
            ? props.renderComponent
            : ({item, index}) => (
                <RenderItem
                  {...getTestId(
                    'RenderItem.df6462c7-2507-46da-8990-a7166bbc5e3e'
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
        ListFooterComponent={LoadingMore}
        RefreshControl={LoadingIndicator}
        onRefresh={onRefresh}
        ListEmptyComponent={
          props.ListEmptyComponent ? props.ListEmptyComponent : msgToEmptyList
        }
        refreshing={isRefreshing}
        keyExtractor={getkeyExtractor}
        ItemSeparatorComponent={lineSeparator}
        numColumns={props.numberOfColumns}
        columnWrapperStyle={props.columnWrapperStyle}
      />
    );
  }
});
