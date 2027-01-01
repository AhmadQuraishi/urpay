import React, {
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from 'react';
import Screen, { IScreenProps } from '../screen';
import ScreenSectionList, {
  IScreenSectionListProps,
  Section,
} from '../../../organisms/screenSectionList';
import EmptyView, {
  IEmptyViewProps,
} from 'src/v2/components/molecules/emptyView';
import ErrorView, {
  IErrorViewProps,
} from 'src/v2/components/molecules/errorView';
import View from 'src/v2/components/atoms/view';
import { IChoiceBarProps } from 'src/v2/components/organisms/choiceBar';
import { Alert, LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';
import { Util } from 'urpay/utils';
import AppContext from 'urpay/utils/AppContext';
import { RouteProp, useRoute } from '@react-navigation/core';

export interface ScreenWithSectionListRef {
  /** Programmatically select a filter chip by index (does not call filterProps.onPress). */
  /** Displays a "hello world" alert. */
  setFilterSelection: (payload: Object) => void;
}

export interface IScreenWithSectionListProps<T>
  extends Omit<IScreenSectionListProps<T>, 'emptyView' | 'errorView'>,
  IScreenProps {
  emptyViewProps?: IEmptyViewProps;
  errorViewProps?: IErrorViewProps;
  groupingFunction?: (data: T[]) => Section<T>[];
  version?: string;
  skeletonNumber?: number;
}

function ScreenWithSectionListInner<T>(
  {
    // Section List Props
    fetchData,
    renderItem,
    renderSectionHeader,
    idleView,
    refreshable,
    footerView,
    headerView,
    itemSeparatorView,
    sectionSeparatorView,
    isIdel,
    sectionListStyle,
    skeletonNumber,
    // Screen Props
    headerProps,
    searchProps,
    filterProps,
    footerProps,
    bannerProps,
    searchFilterProps,
    searchFilterLayout,
    bannerLayout,
    errorViewProps,
    emptyViewProps,
    groupingFunction,
    keyExtractor,
    version,
    children,
    ...rest
  }: IScreenWithSectionListProps<T>,
  ref: React.Ref<ScreenWithSectionListRef>
) {

  

  const emptyView = useMemo(
    () => { return <EmptyView {...emptyViewProps} /> },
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
  let route:
    | RouteProp<{ params?: { initialChip?: object; refreshKey?: number } }, 'params'>
    | undefined;
  try {
    route = useRoute<
      RouteProp<{ params?: { initialChip?: object; refreshKey?: number } }, 'params'>
    >();
  } catch {
    route = undefined;
  }

  useEffect(() => {
    const payload = route?.params?.initialChip
    if(!payload)return;

    const shouldSkipSelection = filterProps?.onPress?.(payload) === true;
    if (shouldSkipSelection)return;

    setFilterValue(payload);
  }, [route?.params?.initialChip, route?.params?.refreshKey])

  useImperativeHandle(ref, () => ({
    setFilterSelection: (payload: Object) => {
      const shouldSkipSelection = filterProps?.onPress?.(payload) === true;

      if (shouldSkipSelection) {
        return;
      }

      setFilterValue(payload);
    },
  }), [filterProps]);

  const wrappedSearchProps = useMemo(() => {
    if (!searchProps) {
      return undefined;
    }

    return {
      ...searchProps,
      onSearchChange: (text: string) => {
        setSearchValue(text);
        searchProps.onSearchChange?.(text);
      },
    };
  }, [searchProps]);

  const wrappedFilterProps = useMemo(() => {
    if (!filterProps) {
      return undefined;
    }

    return {
      ...filterProps,
      onPress: (payload: object) => {
        const shouldSkipSelection = filterProps.onPress?.(payload) === true;

        if (shouldSkipSelection) {
          return true;
        }

        setFilterValue(payload);
        return;
      },
    } as IChoiceBarProps<object>;
  }, [filterProps]);

  const onContentSizeChange = useCallback((contentWidth, contentHeight) => {
    contentHeightRef.current = contentHeight;
  }, []);

  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>): void => {
    // Dismiss keyboard on scroll
    // Keyboard.dismiss();


    const { x, y } = event.nativeEvent.contentOffset;
    //  console.log("==emad==",
    //    AppContext.getCurrentRoute(),
    //     "SectionList", "scrolling", y,
    //      contentHeightRef.current, getScreenHight());
    if (contentHeightRef.current < getScreenHight()) {
      return;
    }

    if (
      y > 1/*getScreenHight(10)*/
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
      bannerProps={bannerProps}
      searchProps={wrappedSearchProps}
      filterProps={wrappedFilterProps}
      searchFilterProps={searchFilterProps}
      searchFilterLayout={searchFilterLayout}
      bannerLayout={bannerLayout}
      footerProps={footerProps}
      disableAutoHeaderHidden={!Util.Functions.IsIOS()}
      {...rest}>
      {children}

      <ScreenSectionList<T>
        onContentSizeChange={onContentSizeChange}
        version={version}
        fetchData={fetchData}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        footerView={footerView}
        headerView={headerView}
        itemSeparatorView={itemSeparatorView}
        filter={filterValue}
        search={searchValue}
        refreshable={refreshable}
        sectionSeparatorView={sectionSeparatorView}
        idleView={idleView}
        isIdel={isIdel}
        emptyView={emptyView}
        errorView={errorView}
        groupingFunction={groupingFunction}
        keyExtractor={keyExtractor}
        sectionListStyle={sectionListStyle}
        skeletonNumber={skeletonNumber}
        onScroll={onScroll}
      />

    </Screen>
  );
}

const ScreenWithSectionList = React.forwardRef(
  ScreenWithSectionListInner
) as <T>(
  props: IScreenWithSectionListProps<T> & {
    ref?: React.Ref<ScreenWithSectionListRef>;
  }
) => React.ReactElement;

export default ScreenWithSectionList;
