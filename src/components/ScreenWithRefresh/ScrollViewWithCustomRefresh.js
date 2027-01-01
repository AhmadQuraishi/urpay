// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {RefreshControl, ScrollView} from 'react-native';
import {Util} from 'src/util';
import {useTheme} from 'src/Theme/useTheme';
export const ScrollViewWithCustomRefresh = (props) => {
  const {AppStylesV2} = useTheme();
  const {isRefreshing, onRefresh, onScroll, style} = props;

  return (
    <ScrollView
      {...getTestId('ScrollView.046ebbb0-9126-4f6f-854b-41c6d3d8fd69')}
      onScroll={onScroll}
      scrollEventThrottle={16}
      contentContainerStyle={[style]}
      refreshControl={
        <RefreshControl
          {...getTestId('RefreshControl.2a15dd43-e0ce-425a-94dd-ef70652ae5b0')}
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
      showsVerticalScrollIndicator={false}>
      {props.children}
    </ScrollView>
  );
};
