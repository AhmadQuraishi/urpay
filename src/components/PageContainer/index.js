// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import style from './style';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {useTheme} from 'src/Theme/useTheme';

export type PageContainerType = {
  withScroll?: boolean,
  withPadding?: boolean,
  bgColor: string,
  withBottomPadding?: boolean,
  keyboardShouldPersistTaps?: string,
  onLayout?: () => void,
  style?: ViewStyle,
  children: React.Node,
  scrollViewProps?: any,
  bounces?: boolean,
};
const PageContainer = ({withScroll = false, withPadding = true, withBottomPadding = true, ...props}: PageContainerType): React.Node => {
  const {AppStylesV2} = useTheme();

  const getMainStyles = () => {
    return [
      style.container,
      {
        paddingHorizontal:
          withPadding === true ? AppStylesV2.page_padding : 0,
        paddingBottom:
          withBottomPadding === false ? null : AppStylesV2.tabs_height,
      },
      {backgroundColor: props.bgColor ?? AppStylesV2.background_default},
    ];
  };

  if (withScroll === true) {
    return (
      <ScrollView
        bounces={props.bounces}
        {...getTestId('ScrollView.15501112-31e5-4aab-83ab-089998d023da')}
        onLayout={props.onLayout}
        contentContainerStyle={[...getMainStyles(), {flex: 0}, props.style]}
        keyboardShouldPersistTaps="handled"
        {...props.scrollViewProps}>
        {props.children}
      </ScrollView>
    );
  } else {
    return (
      <View
        {...getTestId('View.5fa939ba-16df-42fe-a8c4-48948e73abdc')}
        onLayout={props.onLayout}
        style={[...getMainStyles(), props.style]}>
        {props.children}
      </View>
    );
  }
};
export default PageContainer;
