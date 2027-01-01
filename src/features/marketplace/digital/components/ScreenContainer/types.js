// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';

import type {
  TextStyle,
  ViewStyle,
} from 'react-native/Libraries/StyleSheet/StyleSheet';

export type BottomAction = {
  text?: string,
  viewStyles?: ViewStyle,
  textStyles?: TextStyle,
  disabled?: boolean,
  onPress: () => void | Promise<void>,
  icon?: string,
  loading?: boolean,
  renderComponent?: React.Node,
  leftComponent?: React.Node,
  rightComponent?: React.Node,
  viewsContainerStyles?: ViewStyle,
  buttonContainerStyles?: ViewStyle,
  iconFill?: string,
  withAmount?: string,
};

export type HeaderAction = {
  icon?: string,
  iconFill?: string,
  viewStyles?: ViewStyle,
  iconSize?: number,
  onPress: () => void,
  badge?: ?string,
};

export type ScreenContainerProps = {
  children?: React.Node,
  title: string,

  headerStyle?: 'light' | 'dark',
  withBack?: boolean,
  onBackPressed?: () => void,
  endActions?: HeaderAction[],

  primaryButton?: BottomAction,
  secondaryButton?: BottomAction,
  useFloatingButtons?: boolean,
  floatingButtonsColors?: string[],
  floatingButtonsLocations?: number[],
  noHorizontalPadding?: boolean,
  withScrollView?: boolean,
  noTopSafeArea?: boolean,
  noBottomSafeArea?: boolean,
  contentStyles?: ViewStyle,
  contentContainerStyles?: ViewStyle,
  withContentFillContainer?: boolean,
  scrollViewProps?: any,
  leftIcon?: {
    size?: number,
    icon: string,
    action: () => void,
    leftText?: Array,
    type?: 'text' | 'img',
  },
  extraHeight?: number,
};
