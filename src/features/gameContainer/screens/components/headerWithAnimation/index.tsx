import React, {forwardRef} from 'react';
import {View, StyleSheet, FlatList, FlatListProps} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from 'src/Theme/useTheme';
import useController from './controller';

type HeaderWithAnimationProps<ItemT> = {
  height?: number;
  headerComponent: JSX.Element;
  listProps: FlatListProps<ItemT>;
};

const HeaderWithAnimation = forwardRef(
  <ItemT,>(
    {height = 200, headerComponent, listProps}: HeaderWithAnimationProps<ItemT>,
    ref: React.Ref<View>
  ) => {
    const {top} = useSafeAreaInsets();
    const {AppStylesV2} = useTheme();
    const {scrollY, handleScroll} = useController();

    return (
      <View
        style={[
          styles.container,
          {backgroundColor: AppStylesV2.background_default},
        ]}>
        {/* Animated Background */}
        <View
          ref={ref}
          style={[
            styles.gradientContainer,
            {
              backgroundColor: AppStylesV2.header_action_background,
              height: 64 + top ,
              opacity: scrollY / height,
            },
          ]}
        />

        <View
          style={[
            styles.headerContainer,
            {paddingVertical: AppStylesV2.page_padding},
          ]}>
          {headerComponent}
        </View>
        <View style={{backgroundColor: AppStylesV2.background_default}}>
          <FlatList
            showsVerticalScrollIndicator={false}
            {...listProps}
            onScroll={(e) => {
              handleScroll(e);
            }}
            scrollEventThrottle={16}
          />
        </View>
      </View>
    );
  }
);

export default HeaderWithAnimation;

const styles = StyleSheet.create({
  container: {flex: 1},
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2,
    borderBottomEndRadius: 40,
  },
  gradientContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    borderBottomEndRadius: 40,
    zIndex: 1,
  },
});
