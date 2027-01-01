import React, {
  useRef,
  useMemo,
  useState,
  useCallback,
  useEffect,
} from 'react';
import {
  LayoutChangeEvent,
  StyleProp,
  View,
  ViewStyle,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Keyboard,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import styles from './styles';
import ScreenHeader, {
  IScreenHeaderProps,
} from '../../../molecules/screenHeader';
import ScreenFooter, {
  IScreenFooterProps,
} from '../../../molecules/screenFooter';
import ChoiceBar, { IChoiceBarProps } from '../../../organisms/choiceBar';
import SearchBar, { ISearchBarProps } from '../../../molecules/searchBar';
import SearchFilterBar, {
  ISearchFilterBarProps,
} from 'src/v2/features/transactions/components/molecules/searchFilterBar';
import { REVERSED_STYLES } from './constants';
import Loader from 'src/v2/components/atoms/loader';
import BackgroundView, {
  IBackgroundProps,
  ILottieBackgroundProps,
  IImageBackgroundProps,
  IGradientBackgroundProps,
} from '../../../molecules/backgroundView';
import { HEADER_MODE } from 'src/v2/components/molecules/screenHeader/constants';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';
import AppContext from 'urpay/utils/AppContext';
import { Util } from 'urpay/utils';
import AdBannerGroup, {
  IAdBannerConfig,
} from 'src/v2/components/organisms/adBannerGroup';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';

export type { IAdBannerConfig };

// Re-export background types for consumers
export type {
  IBackgroundProps,
  ILottieBackgroundProps,
  IImageBackgroundProps,
  IGradientBackgroundProps,
};

export interface IScreenProps {
  // optional Props
  headerProps?: IScreenHeaderProps;
  footerProps?: IScreenFooterProps;
  filterProps?: IChoiceBarProps<any>;
  searchProps?: ISearchBarProps;
  searchFilterProps?: ISearchFilterBarProps;
  isReversed?: boolean;
  bannerProps?: {
    position?: 'top' | 'bottom';
    component: React.ReactNode;
    style?: StyleProp<ViewStyle>;
  };
  adBannerProps?: IAdBannerConfig;
  disableBottomPadding?: boolean;
  disableHorizontalPadding?: boolean;
  disableAutoHeaderHidden?: boolean;
  headerBackground?: string;

  /**
   * Background props for the screen.
   * Supports lottie animations, images, and gradients.
   *
   * Platform behavior:
   * - If only lottieProps: displays Lottie animation on both platforms
   * - If only imageProps: displays image on both platforms
   * - If only gradientProps: displays gradient on both platforms
   * - If lottieProps AND (imageProps OR gradientProps):
   *   - iOS: displays Lottie animation
   *   - Android: displays image or gradient (image takes priority)
   */
  backgroundProps?: IBackgroundProps;

  // Layout callbacks
  onLayoutHeader?: (event: LayoutChangeEvent) => void;
  onLayoutFooter?: (event: LayoutChangeEvent) => void;
  searchLayout?: (event: LayoutChangeEvent) => void;
  filterLayout?: (event: LayoutChangeEvent) => void;
  searchFilterLayout?: (event: LayoutChangeEvent) => void;
  headerLayout?: (event: LayoutChangeEvent) => void;
  bannerLayout?: (event: LayoutChangeEvent) => void;

  // optional Components
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  skipScreenPaddingTop?: boolean;
  enableKeyboardAvoidance?: boolean;
  screenLoader?: boolean;
}

export interface ScreenRef {
  filterRef: () => React.RefObject<View>;
  headerRef: () => React.RefObject<View>;
  searchRef: () => React.RefObject<View>;
  searchFilterRef: () => React.RefObject<View>;
  bannerRef: () => React.RefObject<View>;
}

const Screen = React.forwardRef<ScreenRef, IScreenProps>(
  (
    {
      headerProps,
      footerProps,
      filterProps,
      searchProps,
      searchFilterProps,
      bannerProps,
      adBannerProps,
      backgroundProps,
      onLayoutHeader,
      onLayoutFooter,
      searchLayout,
      filterLayout,
      searchFilterLayout,
      headerLayout,
      bannerLayout,
      disableHorizontalPadding,
      disableBottomPadding,
      disableAutoHeaderHidden = true,
      children,
      style,
      contentStyle,
      skipScreenPaddingTop,
      enableKeyboardAvoidance = false,
      isReversed,
      screenLoader,
      headerBackground,
    },
    ref
  ) => {
    const viewStyle = useStyle(styles);
    const { AppStylesV2 } = useTheme();
    const { top, bottom } = useSafeAreaInsets();
    const heightAnim = useRef(new Animated.Value(156)).current;
    const [headerHeight, setHeaderHeight] = useState<number>(0);
    const isHeaderContainerVisible = useRef<boolean>(true);
    const [isHeaderVisible, setIsHeaderVisible] = useState<boolean>(true);
    // const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

    // useEffect(() => {
    //   const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    //   const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    //   const showSub = Keyboard.addListener(showEvent, () => setIsKeyboardVisible(true));
    //   const hideSub = Keyboard.addListener(hideEvent, () => setIsKeyboardVisible(false));
    //   return () => {
    //     showSub.remove();
    //     hideSub.remove();
    //   };
    // }, []);

    // Refs for collapsible views
    const headerRef = useRef<View>(null);
    const searchRef = useRef<View>(null);
    const filterRef = useRef<View>(null);
    const searchFilterRef = useRef<View>(null);
    const bannerRef = useRef<View>(null);

    const resolvedBannerProps = useMemo(() => {
      if (bannerProps) {
        return bannerProps;
      }
      if (adBannerProps) {
        return {
          component: <AdBannerGroup {...adBannerProps} />,
        } as IScreenProps['bannerProps'];
      }
      return undefined;
    }, [bannerProps, adBannerProps]);

    const combinedStyle = useMemo(() => {
      return [
        viewStyle.screen,
        backgroundProps && viewStyle.transparentBackground,
        style,
        backgroundProps && {
          zIndex: 100,
          width: '100%',
          height: '100%',
          position: 'absolute',
        },
        disableAutoHeaderHidden === false && {
          minHeight: getScreenHight(100) - top - bottom - 48,
        },
      ];
    }, [
      viewStyle.screen,
      viewStyle.transparentBackground,
      backgroundProps,
      style,
      disableAutoHeaderHidden,
    ]);

    const combinedContentStyle = useMemo(
      () => [
        viewStyle.contentStyle,
        disableBottomPadding && viewStyle.disableBottomPadding,
        disableHorizontalPadding && viewStyle.disableHorizontalPadding,
        contentStyle,
      ],
      [
        viewStyle.screen,
        contentStyle,
        disableHorizontalPadding,
        disableBottomPadding,
      ]
    );

    const bottomStyle = useMemo(
      () => ({
        paddingBottom: disableBottomPadding
          ? 0
          : Math.max(bottom, AppStylesV2.page_padding),
        backgroundColor: AppStylesV2.background_default,
      }),
      [AppStylesV2.page_padding, bottom, disableBottomPadding]
    );

    const footerStyle = useMemo(
      () => [
        viewStyle.footer,
        bottomStyle,
        backgroundProps ? viewStyle.transparentFooter : undefined,
        footerProps?.style,
      ],
      [viewStyle.footer, bottomStyle, footerProps?.style]
    );

    const memoHeaderBackground = useMemo(
      () =>
        headerBackground && {
          backgroundColor: headerBackground,
        },
      [headerBackground]
    );

    const headerStyle = useMemo(
      () => [
        viewStyle.header,
        { paddingTop: skipScreenPaddingTop ? 0 : top },
        memoHeaderBackground,
      ],
      [viewStyle.header, skipScreenPaddingTop, top, memoHeaderBackground]
    );

    const memoHeaderLayout = useMemo(
      () => [
        { overflow: 'hidden' },
        headerHeight > 10 && disableAutoHeaderHidden === false
          ? { height: heightAnim }
          : undefined,
      ],
      [
        memoHeaderBackground,
        viewStyle.onlayout,
        headerHeight,
        disableAutoHeaderHidden,
      ]
    );

    const memoScreenHeader = useMemo(
      () => [viewStyle.header, memoHeaderBackground],
      [viewStyle.header, memoHeaderBackground]
    );

    React.useImperativeHandle(ref, () => ({
      filterRef: () => {
        return filterRef;
      },
      headerRef: () => headerRef,
      searchRef: () => searchRef,
      searchFilterRef: () => searchFilterRef,
      bannerRef: () => bannerRef,
      hideHeader: () => {
        if (
          headerHeight < getScreenHight(15) ||
          disableAutoHeaderHidden === true
        )
          return; // Skip hiding if header height is too small (e.g., already collapsed or not measured yet)
        if (!isHeaderContainerVisible.current) {
          return;
        }
        isHeaderContainerVisible.current = false;

        // console.log("==emad==", AppContext.getCurrentRoute(), "Screen", "hiding header with height:", headerHeight);

        // headerRef.current?.setNativeProps({ style: { display: 'none' } });
        Animated.timing(heightAnim, {
          toValue: 48,
          duration: 256,
          useNativeDriver: false, // Layout properties (width/height) don't support native driver
        }).start(() => {
          setIsHeaderVisible(false);
          // console.log("==emad==", AppContext.getCurrentRoute(), "Screen", "did hide header with height:", headerHeight);
        });
      },
      showHeader: () => {
        // if (headerHeight < getScreenHight(15)) return; // Skip hiding if header height is too small (e.g., already collapsed or not measured yet)
        if (
          isHeaderContainerVisible.current ||
          disableAutoHeaderHidden === true
        ) {
          return;
        }

        isHeaderContainerVisible.current = true;
        // headerRef.current?.setNativeProps({ style: { display: 'flex' } });
        Animated.timing(heightAnim, {
          toValue: headerHeight,
          duration: 256,
          useNativeDriver: false, // Layout properties (width/height) don't support native driver
        }).start(() => {
          setIsHeaderVisible(true);
        });
      },
    }));

    const onLayoutHeaderInternal = useCallback(
      (event: LayoutChangeEvent) => {
        onLayoutHeader?.(event);
        if (disableAutoHeaderHidden === true) return;
        const { height } = event.nativeEvent.layout;
        //  console.log("==emad==",
        //        AppContext.getCurrentRoute(),
        //         "Screen", "onLayoutHeaderInternal", {height , headerHeight});
        if (height > headerHeight) {
          heightAnim.setValue(height);
          setHeaderHeight(height);
        }
      },
      [setHeaderHeight, headerHeight]
    );

    const backgroundViewProps = useMemo<IBackgroundProps | undefined>(() => {
      if (!backgroundProps) return undefined;

      const shouldChangeToGradient = !!backgroundProps.lottieProps && !Util.Functions.IsIOS();

      if (shouldChangeToGradient) {
        return {
          gradientProps: {
              colors:AppStylesV2.background_action_gradient,
            }
        };
      }

      return backgroundProps;
    }, [backgroundProps, AppStylesV2]);

    const screenContent = useMemo(
      () => (
        <>
          {/* Background View */}
          {backgroundViewProps && <BackgroundView {...backgroundViewProps} />}
          <View style={combinedStyle}>
            <View style={[headerStyle]} />
            <Animated.View ref={headerRef} style={memoHeaderLayout}>
              <View
                onLayout={onLayoutHeaderInternal}
                style={[viewStyle.onlayout, memoHeaderBackground]}
              >
                {/* Header */}
                {headerProps && (
                  <ScreenHeader
                    style={[memoScreenHeader]}
                    {...headerProps}
                    mode={
                      isHeaderVisible
                        ? HEADER_MODE.DEFAULT
                        : HEADER_MODE.COMPACT
                    }
                    headerLayout={headerLayout}
                  />
                )}

                {/* Banner*/}
                {resolvedBannerProps &&
                  resolvedBannerProps.position !== 'bottom' && (
                    <View
                      ref={bannerRef}
                      style={[resolvedBannerProps.style]}
                      onLayout={bannerLayout}
                    >
                      {resolvedBannerProps.component}
                    </View>
                  )}

                {(searchProps ||
                  filterProps ||
                  resolvedBannerProps?.position === 'bottom') && (
                  <View
                    style={[
                      viewStyle.filtersContainer,
                      isReversed && viewStyle[REVERSED_STYLES.REVERSED],
                    ]}
                  >
                    {/* Search */}
                    {searchProps && (
                      <View
                        ref={searchRef}
                        style={viewStyle.searchContainer}
                        onLayout={searchLayout}
                      >
                        <SearchBar style={viewStyle.search} {...searchProps} />
                      </View>
                    )}

                    {resolvedBannerProps?.position === 'bottom' && (
                      <View
                        ref={bannerRef}
                        style={[resolvedBannerProps.style]}
                        onLayout={bannerLayout}
                      >
                        {resolvedBannerProps.component}
                      </View>
                    )}

                    {/* Filter */}
                    {filterProps && (
                      <View
                        ref={filterRef}
                        style={viewStyle.filterContainer}
                        onLayout={filterLayout}
                      >
                        <ChoiceBar
                          contentStyle={viewStyle.filter}
                          {...filterProps}
                        />
                      </View>
                    )}
                  </View>
                )}

                {/* New Search Filter */}
                {searchFilterProps && (
                  <View
                    ref={searchFilterRef}
                    style={viewStyle.filterContainer}
                    onLayout={searchFilterLayout}
                  >
                    <SearchFilterBar
                      style={viewStyle.searchFilter}
                      {...searchFilterProps}
                    />
                  </View>
                )}
              </View>
            </Animated.View>
            <View style={combinedContentStyle}>{children}</View>
          </View>
          <View onLayout={onLayoutFooter}>
            {!(Util.Functions.IsIOS() && enableKeyboardAvoidance) &&
              (footerProps ? (
                <ScreenFooter {...footerProps} style={footerStyle} />
              ) : (
                <View />
              ))}
          </View>

          {screenLoader && (
            <View style={viewStyle.loaderOverlay}>
              <Loader size="large" />
            </View>
          )}
        </>
      ),
      [
        enableKeyboardAvoidance,
        combinedStyle,
        headerStyle,
        viewStyle.onlayout,
        headerProps,
        searchProps,
        filterProps,
        children,
        footerProps,
        footerStyle,
        backgroundProps,
        backgroundViewProps,
        isHeaderVisible,
        setHeaderHeight,
        headerHeight,
        disableAutoHeaderHidden,
        // isKeyboardVisible,
      ]
    );

    if (Util.Functions.IsIOS() && enableKeyboardAvoidance) {
      return (
        // <View onPress={Keyboard.dismiss} accessible={false}>
        <>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
            style={viewStyle.keyboardAvoidance}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
          >
            {screenContent}
            {footerProps && footerProps.inKeyboardAvoidingView && (
              <ScreenFooter {...footerProps} style={footerStyle} />
            )}
          </KeyboardAvoidingView>
          {footerProps && !footerProps.inKeyboardAvoidingView && (
            <ScreenFooter {...footerProps} style={footerStyle} />
          )}
        </>
        // </View>
      );
    }

    return screenContent;
  }
);

export default React.memo(Screen);
