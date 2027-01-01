// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {StyleProp, ViewStyle, StatusBarStyle} from 'react-native';
import {AppHeader as AppHeaderV2} from '../AppHeaderV2';

export type AppHeaderProps = {
  withCurve: boolean;
  withHeaderIcon?: boolean;
  height?: number;
  withGradiant?: boolean;
  icon?: string;
  showIconContainer?: boolean;
  isTransparent?: boolean;
  statusBarStyle?: null | StatusBarStyle | undefined;
  headerText?: string;
  showHeaderTextAsTitle: boolean;
  leftIcon?: {
    icon?: string;
    action: () => void;
    fill?: string;
    width?: number;
    height?: number;
    style?: StyleProp<ViewStyle>;
  };
  rightIcon?: Array<{
    icon?: string;
    action?: () => void;
    fill?: string;
    type?: 'text';
    qty?: number;
    width?: number;
    height?: number;
    style?: StyleProp<ViewStyle>;
  }>;
  animateValue?: any; //used to hide the right icons on scroll,
  bg?: string;
  style?: any;
  children?: any;
  withBadge?: boolean;
  headerTextStyle?: any;
  type?: 'ACTION' | 'DEFAULT';
  disableSafeArea?: boolean;
};

export const AppHeader = (props: AppHeaderProps): any => {
  //if we passed a child for the component
  return (
    <AppHeaderV2
      {...getTestId('AppHeaderV2.71b6b7e5-9dce-4f98-af91-d532e17af051')}
      {...props}
    />
  );
};
