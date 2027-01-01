import { forwardRef, useCallback, useMemo, useRef, useState } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import styles from './styles';
import React from 'react';
import ScreenWithListView, { IScreenWithListViewProps } from '../../screens/screenWithListView';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform } from 'react-native';

export interface ISheetWithListViewProps<T> extends IScreenWithListViewProps<T> {
  onClose?: () => void;
}

function renderSheetWithListView<T>(
  props: ISheetWithListViewProps<T>,
  ref: React.ForwardedRef<BottomSheetRef>
) {
  const { onClose,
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
    fetchData,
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
  } = props;

  const [headerHeight, setHeaderHeight] = useState(0);
  const [footerHeight, setFooterHeight] = useState(0);
  const { bottom } = useSafeAreaInsets();
  const viewStyle = useStyle(styles);

  const onFooterLayoutChange = useCallback((event: any) => {
    setFooterHeight(event.nativeEvent.layout.height);
  }, [setFooterHeight]);

  const onHeaderLayoutChange = useCallback((event: any) => {
    setHeaderHeight(event.nativeEvent.layout.height);
  }, [setHeaderHeight]);

 const contentHeight = useMemo(() => {
    const minBottomPadding = Platform.select({
      ios: 16,
      android: 32,
      default: 16,
    });
    const safeBottomPadding = Math.max(bottom, minBottomPadding);
    return { height: getScreenHight(90) - headerHeight - footerHeight - safeBottomPadding };
  }, [headerHeight, footerHeight, bottom]);

  return (
    <BottomSheet
      sheetSize='L'
      ref={ref}
      onClose={() => {
        if (onClose) {
          onClose();
        }
      }}
      style={viewStyle.sheet}
      withDragHandle={true}
      scrollEnabled={false}>
      <ScreenWithListView<T>
        onLayoutHeader={onHeaderLayoutChange}
        onLayoutFooter={onFooterLayoutChange}
        skipScreenPaddingTop={true}
        contentStyle={contentHeight}
        headerProps={headerProps}
        footerProps={footerProps}
        filterProps={filterProps}
        searchProps={searchProps}
        emptyViewProps={emptyViewProps}
        errorViewProps={errorViewProps}
        idleView={idleView}
        footerView={footerView}
        headerView={headerView}
        itemSeparatorView={itemSeparatorView}
        skeletonView={skeletonView}
        skeletonNumber={skeletonNumber}
        pageCount={pageCount}
        refreshable={refreshable}
        withoutBackground={withoutBackground}
        version={version}
        idle={idle}
        numberOfColumns={numberOfColumns}
        renderItem={renderItem}
        fetchData={fetchData}
        children={children}
        disableAutoHeaderHidden={true}
        {...rest}
      />
    </BottomSheet>
  );
}

const SheetWithListView = forwardRef(renderSheetWithListView);

export default React.memo(SheetWithListView);
