import React, { useMemo, useRef } from 'react';
import {
  View,
  StyleProp,
  ViewStyle,
  Platform,
  RefreshControl,
} from 'react-native';
import ScrollContainer from '../../atoms/scrollContainer';
import useController from './controller';
import LottieView from 'lottie-react-native';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { useTheme } from 'src/Theme/useTheme';

interface IScreenContentProps {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  headerRef?: React.RefObject<View>;
  searchRef?: React.RefObject<View>;
  filterRef?: React.RefObject<View>;
  totalHeaderHeight: number;
  headerHeight: number;
  searchHeight: number;
  filterHeight: number;
  scrollEnabled?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  refreshable?: boolean;
  isRefresh?: boolean;
  onRefresh?: () => void;
}

const ScreenContent: React.FC<IScreenContentProps> = ({
  children,
  headerRef,
  searchRef,
  filterRef,
  totalHeaderHeight,
  headerHeight,
  filterHeight,
  searchHeight,
  style,
  scrollEnabled = true,
  contentStyle,
  refreshable,
  isRefresh,
  onRefresh,
}) => {
  const totalHeaderHeightRef = useRef(totalHeaderHeight);
  const headerHeightRef = useRef(headerHeight);
  const searchHeightRef = useRef(searchHeight);
  const filterHeightRef = useRef(filterHeight);

  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme()
  const { animatedRefreshRef, lottieRef, onAnimationFinish, onScroll } =
    useController({
      headerRef,
      searchRef,
      filterRef,
      isRefresh,
      filterHeight,
      headerHeight,
      searchHeight,
      onRefresh,
    });

const combinedContentStyle = useMemo(() => {
      return [contentStyle, { paddingTop: isRefresh && Platform.OS === 'ios' ? 72 : 0 }];
    }
    , [contentStyle , isRefresh]);

  const lottieAsset = useMemo(
    () =>
      AppStylesV2.isDark
        ? require('../../../../assets/lottie/Urpay_Loader_Blue.json')
        : require('../../../../assets/lottie/Urpay_Loader_lottie.json'),
    []
  );

  const LoadingView = useMemo(
    () => (
      <LottieView
        ref={lottieRef}
        source={lottieAsset}
        style={viewStyle.lottie}
        resizeMode={'cover'}
        autoPlay={false}
        speed={1}
        loop={false}
        onAnimationFinish={onAnimationFinish}
      />
    ),
    []
  );

  const refreshControl = useMemo(() => {
    {
      return Platform.OS === 'android' && onRefresh ? (
        <RefreshControl
          refreshing={isRefresh ?? false}
          onRefresh={onRefresh}
        />
      ) : undefined
    }
  }, [isRefresh, onRefresh]);


  return (
    <>
      {Platform.OS === 'ios' && (
        <View ref={animatedRefreshRef} style={viewStyle.lottieContainer}>
          <View style={viewStyle.lottieInnerContainer}>{LoadingView}</View>
        </View>
      )}
      <ScrollContainer
        scrollEnabled={scrollEnabled}
        refreshControl={refreshControl}
        bounces={refreshable}
        contentStyle={combinedContentStyle}
        scrollEventThrottle={16}
        onScroll={onScroll}>
        {children}
      </ScrollContainer>
    </>
  );
};

export default React.memo(ScreenContent);
