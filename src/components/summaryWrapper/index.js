import React from 'react';
import {
  StatusBar,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';
import PageSpace from 'src/components/PageSpace';
import getTestId from 'urpay/utils/getTestId';

import { Util } from 'src/util';
import { useTheme } from 'src/Theme/useTheme';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

type Props = {
  children: any,
  bgColor?: string,
  isScrollable?: boolean,
  scrollContainerStyle?: StyleProp<ViewStyle>,
  bounces?: boolean,
  curvedContainerStyle?: StyleProp<ViewStyle>,
};
export const SummeryPageWrapper = (props: Props) => {
  const { AppStylesV2 } = useTheme();
  const { top } = useSafeAreaInsets();
  return (
    <View
      {...getTestId('View.fdbe78f4-e552-4527-b553-1d7c30d69734')}
      style={{
        flex: 1,
        backgroundColor: AppStylesV2.background_default,
        // paddingTop: top,
      }}
    >
      <CurvedView style={props.curvedContainerStyle}>
        {props.children[0]}
      </CurvedView>
      <KeyboardAwareScrollView
        {...getTestId(
          'KeyboardAwareScrollView.ad525394-8cc1-4ec1-8076-a502b3cc570c'
        )}
        scrollEnabled={props.isScrollable}
        bounces={props.bounces !== undefined ? props.bounces : true}
        contentContainerStyle={{
          flex: 1,
        }}
      >
        {/* {props.children[0]} */}

        {props.children[1]}
      </KeyboardAwareScrollView>
    </View>
  );
};

export const CurvedView = (props) => {
  const { AppStylesV2 } = useTheme();
  const { top } = useSafeAreaInsets();
  const backgroundColor = Util.Functions.isKidAccount()
    ? AppStylesV2.gradiant_color_2
    : AppStylesV2.gradiant_color_1;

  return (
    <View
      style={[
        {
          paddingTop: top,
          backgroundColor: AppStylesV2.background_action,
          paddingBottom: 24,
        },
        style.curvedView,
      ]}
    >
      {props.children}
    </View>
  );
};

const style = StyleSheet.create({
  curvedView: {
    overflow: 'hidden',
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 40,
  },
  padding: {
    paddingVertical: 24,
  },
});
