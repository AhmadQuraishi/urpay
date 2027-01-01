import React, {useState, forwardRef} from 'react';
import Screen, {IScreenProps} from '../screen';
import {LayoutChangeEvent, StyleProp, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenContent from 'src/v2/components/organisms/screenContent';
import { PageSpace } from 'urpay/components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface IScreenWithScrollProps extends IScreenProps {
  style?: StyleProp<ViewStyle>;
  scrollEnabled?: boolean;
  enableBounce?: boolean;
  refreshable?: boolean;
  isRefresh?: boolean;
  onRefresh?: () => void;
  screenStyle?: {
    style?: StyleProp<ViewStyle>;
    contentStyle?: StyleProp<ViewStyle>;
  };
}

const ScreenWithScroll = forwardRef<any, IScreenWithScrollProps>(
  (
    {
      children,
      headerProps,
      searchProps,
      filterProps,
      footerProps,
      style,
      screenStyle,
      scrollEnabled = true,
      refreshable = false,
      isRefresh,
      onRefresh,
      disableBottomPadding,
      disableHorizontalPadding,
      ...rest
    },
    ref
  ) => {
    const [totalHeaderHeight, setTotalHeaderHeight] = useState(0);
    const [headerHeight, setHeaderHeight] = useState(0);
    const [searchHeight, setSeachHeight] = useState(0);
    const [filterHeight, setFilterHeight] = useState(0);
    const {bottom} = useSafeAreaInsets();
    
    const viewStyle = useStyle(styles);
    const onLayoutHeader = (event: LayoutChangeEvent) => {
      setTotalHeaderHeight(event.nativeEvent.layout.height);
    };

    const headerLayout = (event: LayoutChangeEvent) => {
      setHeaderHeight(event.nativeEvent.layout.height);
    };

    const filterLayout = (event: LayoutChangeEvent) => {
      setFilterHeight(event.nativeEvent.layout.height);
    };

    const searchLayout = (event: LayoutChangeEvent) => {
      setSeachHeight(event.nativeEvent.layout.height);
    };
    const screenRef = React.useRef<any>(null);
    return (
      <Screen
      enableKeyboardAvoidance={true}
        ref={ref ?? screenRef}
        onLayoutHeader={onLayoutHeader}
        filterLayout={filterLayout}
        searchLayout={searchLayout}
        headerLayout={headerLayout}
        headerProps={headerProps}
        searchProps={searchProps}
        filterProps={filterProps}
        footerProps={footerProps}
        disableBottomPadding = {disableBottomPadding}
        disableHorizontalPadding = {disableHorizontalPadding} 
        {...screenStyle}
        {...rest}>
        <ScreenContent
          filterHeight={filterHeight}
          headerHeight={headerHeight}
          searchHeight={searchHeight}
          totalHeaderHeight={totalHeaderHeight}
          scrollEnabled={scrollEnabled}
          contentStyle={style}
          isRefresh={isRefresh}
          onRefresh={onRefresh}
          refreshable={refreshable}>
          {children}
          <PageSpace size={bottom} />
        </ScreenContent>
      </Screen>
    );
  }
);

export default React.memo(ScreenWithScroll);
